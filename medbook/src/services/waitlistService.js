const { getClient } = require("../db/pool");
const appointmentRepository = require("../repositories/appointmentRepository");
const slotRepository = require("../repositories/slotRepository");
const waitlistRepository = require("../repositories/waitlistRepository");
const { toInt } = require("../utils/validate");
const { httpError } = require("../errors");

const PRIORITY_RANK = { urgent: 0, high: 1, normal: 2 };
const CLOSED_REASONS = new Set([
  "not_valid",
  "entry_removed",
  "overlap",
  "not_on_list",
  "slot_not_for_offer",
  "already_on_slot",
]);

function translateError(error) {
  if (error && error.statusCode) return error;
  if (error && error.code === "40P01") {
    return httpError(409, "Thao tác xung đột, hãy thử lại");
  }
  if (error && error.code === "23505") {
    if (
      error.constraint === "one_active_waitlist_entry_per_patient_doctor" ||
      error.constraint === "one_active_waitlist_entry_per_patient_specialization"
    ) {
      return httpError(409, "Đã có dòng chờ cho đích này");
    }
    if (
      error.constraint === "one_open_offer_per_patient" ||
      error.constraint === "one_open_offer_per_slot"
    ) {
      return httpError(409, "Đề xuất đã kết thúc");
    }
  }
  return httpError(500, "Lỗi máy chủ");
}

async function withTransaction(work) {
  const client = await getClient();
  try {
    await client.query("begin");
    const value = await work(client);
    await client.query("commit");
    return value;
  } catch (error) {
    try {
      await client.query("rollback");
    } catch (_rollbackError) {
      /* giao dịch đã đóng */
    }
    throw error;
  } finally {
    client.release();
  }
}

function wallDate(value) {
  if (!value) return "";
  if (typeof value === "string") return value.slice(0, 10);
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function wallTime(value) {
  if (!value) return "";
  if (typeof value === "string") return value.slice(0, 5);
  const hours = String(value.getHours()).padStart(2, "0");
  const minutes = String(value.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function minutesOf(timeText) {
  const [hours, minutes] = wallTime(timeText).split(":").map(Number);
  return hours * 60 + minutes;
}

function slotStartInstant(date, startTime) {
  return new Date(`${wallDate(date)}T${wallTime(startTime)}:00+07:00`);
}

function rangesOverlap(left, right) {
  if (wallDate(left.date) !== wallDate(right.date)) return false;
  const leftStart = minutesOf(left.start);
  const leftEnd = minutesOf(left.end);
  const rightStart = minutesOf(right.start);
  const rightEnd = minutesOf(right.end);
  return leftStart < rightEnd && rightStart < leftEnd;
}

function isPastExpiry(expiresAt) {
  const expires = expiresAt instanceof Date ? expiresAt : new Date(expiresAt);
  return Date.now() > expires.getTime();
}

function offerTiming(date, startTime) {
  const start = slotStartInstant(date, startTime);
  if (Date.now() > start.getTime()) return "past_start";
  const minutes = (start.getTime() - Date.now()) / 60000;
  if (minutes < 30) return "under_30";
  return "ok";
}

function publicOffer(row, includeMessageStatus) {
  if (!row) return null;
  const offer = { ...row };
  if (!includeMessageStatus) delete offer.patientMessageStatus;
  return offer;
}

function publicAppointment(row) {
  return {
    id: row.id,
    status: row.status,
    type: row.type,
    slotId: row.slotId,
    date: row.date,
    startTime: row.startTime,
    endTime: row.endTime,
    doctorName: row.doctorName,
    specialization: row.specialization,
  };
}

async function readOffer(client, id, includeMessageStatus) {
  const rows = await waitlistRepository.listOffersForRead(client, null);
  return publicOffer(rows.find((row) => row.id === id) || null, includeMessageStatus);
}

async function readMessage(client, audience, id) {
  const rows = await waitlistRepository.listMessagesForRead(client, audience, null);
  return rows.find((row) => row.id === id) || null;
}

async function writeMessage(client, values) {
  const inserted = await waitlistRepository.insertMessage(client, values);
  return readMessage(client, values.audience, inserted.id);
}

function priorityRank(priority) {
  if (priority == null) return PRIORITY_RANK.normal;
  if (Object.prototype.hasOwnProperty.call(PRIORITY_RANK, priority)) return PRIORITY_RANK[priority];
  return null;
}

async function staffOnlyMessage(client, slotId, sourceAppointmentId, kind) {
  return writeMessage(client, {
    audience: "staff",
    patientId: null,
    offerId: null,
    slotId,
    sourceAppointmentId,
    kind,
  });
}

async function selectOne(client, { sourceAppointmentId, slotId }) {
  await slotRepository.findForUpdate(client, slotId);
  const slot = await waitlistRepository.findSlotRow(client, slotId);
  const source = await waitlistRepository.findAppointmentForActivation(client, sourceAppointmentId);
  const sourcePatient = source
    ? await waitlistRepository.findPatientById(client, source.patient_id)
    : null;

  if (
    !slot ||
    slot.doctor_exists == null ||
    slot.specialization_exists == null ||
    !sourcePatient
  ) {
    const message = await staffOnlyMessage(client, slotId, sourceAppointmentId, "invalid_target");
    return { offer: null, message, created: false };
  }

  const activeOnSlot = await waitlistRepository.listActiveAppointmentsOnSlot(client, slotId);
  if (activeOnSlot.length) {
    const message = await staffOnlyMessage(client, slotId, sourceAppointmentId, "invalid_target");
    return { offer: null, message, created: false, halted: true };
  }

  if (slot.status !== "available") {
    const message = await staffOnlyMessage(client, slotId, sourceAppointmentId, "invalid_target");
    return { offer: null, message, created: false };
  }

  const existingOpen = await waitlistRepository.findOpenOfferBySlotId(client, slotId);
  if (existingOpen) {
    return { offer: null, message: null, created: false, halted: true };
  }

  if (source.type !== "in_person" && source.type !== "online") {
    const message = await staffOnlyMessage(client, slotId, sourceAppointmentId, "invalid_type");
    return { offer: null, message, created: false };
  }

  const timing = offerTiming(slot.date, slot.start_time);
  if (timing !== "ok") {
    const message = await staffOnlyMessage(client, slotId, sourceAppointmentId, timing);
    return { offer: null, message, created: false };
  }

  if (minutesOf(slot.end_time) < minutesOf(slot.start_time)) {
    const message = await staffOnlyMessage(client, slotId, sourceAppointmentId, "invalid_slot");
    return { offer: null, message, created: false };
  }

  const doctorSlots = await waitlistRepository.listSlotsByDoctor(client, slot.doctor_id);
  const overlappingSlot = doctorSlots.some((other) => {
    if (other.id === slot.id) return false;
    return rangesOverlap(
      { date: slot.date, start: slot.start_time, end: slot.end_time },
      { date: other.date, start: other.start_time, end: other.end_time },
    );
  });
  if (overlappingSlot) {
    const message = await staffOnlyMessage(client, slotId, sourceAppointmentId, "invalid_slot");
    return { offer: null, message, created: false };
  }

  const entries = await waitlistRepository.listActiveEntries(client);
  const matched = entries.filter((entry) => {
    if (entry.doctor_id != null && entry.doctor_id === slot.doctor_id) return true;
    if (entry.specialization_id != null && entry.specialization_id === slot.specialization_id) {
      return true;
    }
    return false;
  });

  const now = Date.now();
  const eligible = matched
    .map((entry) => ({ entry, rank: priorityRank(entry.priority) }))
    .filter((item) => item.rank != null)
    .map((item) => ({
      ...item,
      waitMinutes: Math.floor((now - new Date(item.entry.recorded_at).getTime()) / 60000),
    }))
    .sort((left, right) => {
      if (left.rank !== right.rank) return left.rank - right.rank;
      if (left.waitMinutes !== right.waitMinutes) return right.waitMinutes - left.waitMinutes;
      const recorded = new Date(left.entry.recorded_at) - new Date(right.entry.recorded_at);
      if (recorded !== 0) return recorded;
      return left.entry.patient_id - right.entry.patient_id;
    });

  let declinedCount = 0;
  let chosen = null;
  for (const item of eligible) {
    const entry = item.entry;
    const declined = await waitlistRepository.listDeclinedOrExpiredForPatientSlot(
      client,
      entry.patient_id,
      slotId,
    );
    if (declined.length) {
      declinedCount += 1;
      continue;
    }
    const openElsewhere = await waitlistRepository.findOpenOfferByPatientId(client, entry.patient_id);
    if (openElsewhere) continue;

    const appointments = await waitlistRepository.listActiveAppointmentsByPatient(
      client,
      entry.patient_id,
    );
    let overlaps = false;
    for (const appointment of appointments) {
      const otherSlot = await waitlistRepository.findSlotRow(client, appointment.slot_id);
      if (!otherSlot) continue;
      if (
        rangesOverlap(
          { date: slot.date, start: slot.start_time, end: slot.end_time },
          { date: otherSlot.date, start: otherSlot.start_time, end: otherSlot.end_time },
        )
      ) {
        overlaps = true;
        break;
      }
    }
    if (overlaps) continue;
    chosen = entry;
    break;
  }

  if (!chosen) {
    const kind = declinedCount > 0 ? "exhausted" : "no_candidate";
    const message = await staffOnlyMessage(client, slotId, sourceAppointmentId, kind);
    return { offer: null, message, created: false };
  }

  const inserted = await waitlistRepository.insertOffer(client, {
    sourceAppointmentId,
    patientId: chosen.patient_id,
    entryId: chosen.id,
    slotId,
    doctorId: slot.doctor_id,
    specializationId: slot.specialization_id,
    date: wallDate(slot.date),
    startTime: wallTime(slot.start_time),
    endTime: wallTime(slot.end_time),
    type: source.type,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  });
  await writeMessage(client, {
    audience: "patient",
    patientId: chosen.patient_id,
    offerId: inserted.id,
    slotId,
    sourceAppointmentId,
    kind: "invited",
  });
  const staffMessage = await writeMessage(client, {
    audience: "staff",
    patientId: null,
    offerId: inserted.id,
    slotId,
    sourceAppointmentId,
    kind: "invited",
  });
  const offer = await readOffer(client, inserted.id, false);
  return { offer, message: staffMessage, created: true };
}

async function expireOffer(client, offerId) {
  const full = await waitlistRepository.findOfferById(client, offerId);
  if (!full || full.status !== "open" || !isPastExpiry(full.expires_at)) return false;
  await slotRepository.findForUpdate(client, full.slot_id);
  const updated = await waitlistRepository.updateOfferIfOpen(client, full.id, "expired", null);
  if (!updated) return false;
  await writeMessage(client, {
    audience: "patient",
    patientId: full.patient_id,
    offerId: full.id,
    slotId: full.slot_id,
    sourceAppointmentId: full.source_appointment_id,
    kind: "expired",
  });
  await selectOne(client, {
    sourceAppointmentId: full.source_appointment_id,
    slotId: full.slot_id,
  });
  return true;
}

async function expireDueOffers(client, predicate) {
  const offers = await waitlistRepository.listOffersForRead(client, null);
  const openIds = offers.filter((row) => row.status === "open" && predicate(row)).map((row) => row.id);
  for (const id of openIds) {
    await expireOffer(client, id);
  }
}

function presentTargets(doctorId, specializationId) {
  const hasDoctor = doctorId !== undefined && doctorId !== null && doctorId !== "";
  const hasSpec = specializationId !== undefined && specializationId !== null && specializationId !== "";
  return { hasDoctor, hasSpec };
}

async function createEntry({ user, patientId, doctorId, specializationId }) {
  if (!user || (user.role !== "patient" && user.role !== "staff")) {
    throw httpError(403, "Không đủ quyền");
  }
  const targets = presentTargets(doctorId, specializationId);
  if (!targets.hasDoctor && !targets.hasSpec) throw httpError(400, "Thiếu đích");
  if (targets.hasDoctor && targets.hasSpec) throw httpError(400, "Không ghi cả bác sĩ và chuyên khoa");

  const doctor = targets.hasDoctor ? toInt(doctorId) : null;
  const specialization = targets.hasSpec ? toInt(specializationId) : null;
  if (targets.hasDoctor && doctor == null) throw httpError(404, "Không tìm thấy bác sĩ");
  if (targets.hasSpec && specialization == null) throw httpError(404, "Không tìm thấy chuyên khoa");

  let ownerId;
  if (user.role === "patient") {
    const sentOther =
      patientId !== undefined &&
      patientId !== null &&
      patientId !== "" &&
      Number(patientId) !== Number(user.patientId);
    if (sentOther) throw httpError(403, "Không đủ quyền");
    ownerId = user.patientId;
  } else if (patientId === undefined || patientId === null || patientId === "") {
    throw httpError(400, "Thiếu bệnh nhân");
  } else {
    ownerId = toInt(patientId);
    if (ownerId == null) throw httpError(404, "Không tìm thấy bệnh nhân");
  }

  try {
    return await withTransaction(async (client) => {
      const patient = await waitlistRepository.findPatientById(client, ownerId);
      if (!patient) throw httpError(404, "Không tìm thấy bệnh nhân");
      if (doctor != null) {
        const row = await waitlistRepository.findDoctorById(client, doctor);
        if (!row) throw httpError(404, "Không tìm thấy bác sĩ");
      } else {
        const row = await waitlistRepository.findSpecializationById(client, specialization);
        if (!row) throw httpError(404, "Không tìm thấy chuyên khoa");
      }
      const inserted = await waitlistRepository.insertEntry(
        client,
        ownerId,
        doctor,
        specialization,
        "normal",
      );
      return waitlistRepository.findEntryForRead(client, inserted.id);
    });
  } catch (error) {
    throw translateError(error);
  }
}

async function setPriority({ user, entryId, priority }) {
  if (!user || user.role !== "staff") throw httpError(403, "Không đủ quyền");
  const id = toInt(entryId);
  if (id == null) throw httpError(404, "Không tìm thấy dòng chờ");
  if (!["urgent", "high", "normal"].includes(priority)) {
    throw httpError(400, "Mức ưu tiên không hợp lệ");
  }
  try {
    return await withTransaction(async (client) => {
      const entry = await waitlistRepository.findEntryById(client, id);
      if (!entry) throw httpError(404, "Không tìm thấy dòng chờ");
      if (entry.status !== "active") throw httpError(409, "Dòng chờ không còn");
      const updated = await waitlistRepository.updateEntryPriority(client, id, priority);
      if (!updated) throw httpError(409, "Dòng chờ không còn");
      return waitlistRepository.findEntryForRead(client, id);
    });
  } catch (error) {
    throw translateError(error);
  }
}

async function removeEntry({ user, entryId }) {
  const id = toInt(entryId);
  if (id == null) throw httpError(404, "Không tìm thấy dòng chờ");
  if (!user || (user.role !== "patient" && user.role !== "staff")) {
    throw httpError(403, "Không đủ quyền");
  }
  try {
    return await withTransaction(async (client) => {
      const entry = await waitlistRepository.findEntryById(client, id);
      if (!entry) throw httpError(404, "Không tìm thấy dòng chờ");
      if (user.role === "patient" && entry.patient_id !== user.patientId) {
        throw httpError(403, "Không đủ quyền");
      }
      if (entry.status !== "active") throw httpError(409, "Dòng chờ không còn");

      const open = await waitlistRepository.findOpenOfferByEntryId(client, id);
      if (open) {
        const full = await waitlistRepository.findOfferById(client, open.id);
        if (full && isPastExpiry(full.expires_at)) {
          await slotRepository.findForUpdate(client, full.slot_id);
          await expireOffer(client, full.id);
        }
      }

      const stillOpen = await waitlistRepository.findOpenOfferByEntryId(client, id);
      const removed = await waitlistRepository.markEntryRemoved(client, id);
      if (!removed) throw httpError(409, "Dòng chờ không còn");
      if (stillOpen) {
        const full = await waitlistRepository.findOfferById(client, stillOpen.id);
        await slotRepository.findForUpdate(client, stillOpen.slot_id);
        const closed = await waitlistRepository.updateOfferIfOpen(
          client,
          stillOpen.id,
          "closed",
          "entry_removed",
        );
        if (closed && full) {
          await selectOne(client, {
            sourceAppointmentId: full.source_appointment_id,
            slotId: stillOpen.slot_id,
          });
        }
      }
      return waitlistRepository.findEntryForRead(client, id);
    });
  } catch (error) {
    throw translateError(error);
  }
}

async function listMine(user) {
  if (!user || user.role !== "patient") throw httpError(403, "Không đủ quyền");
  try {
    return await withTransaction(async (client) => {
      await expireDueOffers(client, (row) => row.patientId === user.patientId);
      const entries = await waitlistRepository.listEntriesForRead(client, user.patientId);
      const offers = (await waitlistRepository.listOffersForRead(client, user.patientId)).map((row) =>
        publicOffer(row, false),
      );
      const messages = await waitlistRepository.listMessagesForRead(client, "patient", user.patientId);
      return { entries, offers, messages };
    });
  } catch (error) {
    throw translateError(error);
  }
}

async function listForStaff(user) {
  if (!user || user.role !== "staff") throw httpError(403, "Không đủ quyền");
  try {
    return await withTransaction(async (client) => {
      await expireDueOffers(client, () => true);
      const entries = await waitlistRepository.listEntriesForRead(client, null);
      const offers = await waitlistRepository.listOffersForRead(client, null);
      const openSlots = new Set(offers.filter((row) => row.status === "open").map((row) => row.slotId));
      const messages = (await waitlistRepository.listMessagesForRead(client, "staff", null)).filter((row) => {
        if (!openSlots.has(row.slotId)) return true;
        return row.kind !== "no_candidate" && row.kind !== "exhausted";
      });
      return { entries, offers, messages };
    });
  } catch (error) {
    throw translateError(error);
  }
}

async function chainSnapshot(client, sourceAppointmentId, slotId) {
  const offerIds = await waitlistRepository.listOfferIdsBySource(client, sourceAppointmentId);
  const offers = await waitlistRepository.listOffersForRead(client, null);
  const openId = offerIds.find((row) => row.status === "open");
  const offer = openId ? publicOffer(offers.find((row) => row.id === openId.id) || null, false) : null;
  const messageIds = new Set(
    (await waitlistRepository.listMessageIdsBySource(client, sourceAppointmentId))
      .filter((row) => row.audience === "staff")
      .map((row) => row.id),
  );
  const staffMessages = await waitlistRepository.listMessagesForRead(client, "staff", null);
  const related = staffMessages.filter((row) => messageIds.has(row.id) && row.slotId === slotId);
  return { offer, message: related.length ? related[related.length - 1] : null };
}

async function activate({ user, appointmentId }) {
  const id = toInt(appointmentId);
  if (id == null) throw httpError(400, "Thiếu appointmentId");
  if (!user || (user.role !== "patient" && user.role !== "staff")) {
    throw httpError(403, "Không đủ quyền");
  }

  let result;
  try {
    result = await withTransaction(async (client) => {
      const appointment = await waitlistRepository.findAppointmentForActivation(client, id);
      if (!appointment) throw httpError(404, "Không tìm thấy lịch hẹn");
      if (user.role === "patient" && appointment.patient_id !== user.patientId) {
        throw httpError(403, "Không đủ quyền");
      }
      await slotRepository.findForUpdate(client, appointment.slot_id);
      const locked = await appointmentRepository.findForUpdate(client, id);
      if (!locked) throw httpError(404, "Không tìm thấy lịch hẹn");
      if (locked.status === "booked" || locked.status === "confirmed") {
        throw httpError(409, "Chỉ chọn người cho lịch đã hủy");
      }
      if (locked.status !== "cancelled") {
        throw httpError(409, "Chỉ chọn người cho lịch đã hủy");
      }

      const chain = await waitlistRepository.findChainBySourceAppointment(client, id);
      if (chain) {
        return chainSnapshot(client, id, appointment.slot_id);
      }

      await expireDueOffers(client, (row) => row.slotId === appointment.slot_id);
      const selected = await selectOne(client, {
        sourceAppointmentId: id,
        slotId: appointment.slot_id,
      });
      return { offer: selected.offer, message: selected.message, created: selected.created };
    });
  } catch (error) {
    throw translateError(error);
  }

  if (user.role === "patient") return { status: 200, data: { ok: true } };
  if (result.created) return { status: 201, data: { offer: result.offer, message: result.message } };
  return { status: 200, data: { offer: result.offer || null, message: result.message || null } };
}

async function loadOwnedOffer(client, user, offerId) {
  const offer = await waitlistRepository.findOfferById(client, offerId);
  if (!offer) throw httpError(404, "Không tìm thấy đề xuất");
  if (!user || user.role !== "patient" || offer.patient_id !== user.patientId) {
    throw httpError(403, "Không đủ quyền");
  }
  return offer;
}

function sameWall(left, right) {
  return wallDate(left) === wallDate(right);
}

async function closeAndMaybeSelect(client, offer, reason) {
  const closed = await waitlistRepository.updateOfferIfOpen(client, offer.id, "closed", reason);
  if (!closed) return false;
  if (!CLOSED_REASONS.has(reason)) return true;
  const slot = await waitlistRepository.findSlotRow(client, offer.slot_id);
  const invite =
    reason !== "already_on_slot" &&
    reason !== "not_valid" &&
    slot &&
    slot.status === "available";
  if (reason === "not_valid" && slot && slot.status === "available") {
    await selectOne(client, {
      sourceAppointmentId: offer.source_appointment_id,
      slotId: offer.slot_id,
    });
    return true;
  }
  if (invite) {
    await selectOne(client, {
      sourceAppointmentId: offer.source_appointment_id,
      slotId: offer.slot_id,
    });
  }
  return true;
}

async function acceptInTransaction(client, user, offerId) {
  const existing = await waitlistRepository.findOfferById(client, offerId);
  if (!existing) throw httpError(404, "Không tìm thấy đề xuất");
  if (!user || user.role !== "patient" || existing.patient_id !== user.patientId) {
    throw httpError(403, "Không đủ quyền");
  }

  await slotRepository.findForUpdate(client, existing.slot_id);
  await waitlistRepository.lockActiveAppointmentsByPatient(client, existing.patient_id);
  const offer = await waitlistRepository.findOfferById(client, offerId);
  if (!offer) throw httpError(404, "Không tìm thấy đề xuất");
  if (offer.status === "expired") return { error: httpError(409, "Đã hết hạn") };
  if (offer.status !== "open") return { error: httpError(409, "Đề xuất đã kết thúc") };
  if (isPastExpiry(offer.expires_at)) {
    await expireOffer(client, offer.id);
    return { error: httpError(409, "Đã hết hạn") };
  }

  const slot = await waitlistRepository.findSlotRow(client, offer.slot_id);
  const patient = await waitlistRepository.findPatientById(client, offer.patient_id);
  const doctor = slot ? await waitlistRepository.findDoctorById(client, slot.doctor_id) : null;
  const specialization = doctor
    ? await waitlistRepository.findSpecializationById(client, doctor.specialization_id)
    : null;
  if (!slot || !patient || !doctor || !specialization) {
    await closeAndMaybeSelect(client, offer, "not_valid");
    return { error: httpError(409, "Không còn hiệu lực") };
  }
  if (slot.status !== "available") {
    const active = await waitlistRepository.listActiveAppointmentsOnSlot(client, offer.slot_id);
    await closeAndMaybeSelect(client, offer, "not_valid");
    if (active.length) return { error: httpError(409, "Suất đã có người nhận") };
    return { error: httpError(409, "Không còn hiệu lực") };
  }

  const entry = await waitlistRepository.findEntryById(client, offer.entry_id);
  if (!entry || entry.status !== "active") {
    await closeAndMaybeSelect(client, offer, "not_on_list");
    return { error: httpError(409, "Không nhận chấp nhận") };
  }

  const appointments = await waitlistRepository.listActiveAppointmentsByPatient(client, offer.patient_id);
  if (appointments.some((row) => row.slot_id === offer.slot_id)) {
    await closeAndMaybeSelect(client, offer, "already_on_slot");
    return { error: httpError(409, "Không nhận chấp nhận") };
  }

  const snapshotMatches =
    slot.doctor_id === offer.doctor_id &&
    slot.specialization_id === offer.specialization_id &&
    sameWall(slot.date, offer.date) &&
    wallTime(slot.start_time) === wallTime(offer.start_time) &&
    wallTime(slot.end_time) === wallTime(offer.end_time);
  if (!snapshotMatches) {
    await closeAndMaybeSelect(client, offer, "slot_not_for_offer");
    return { error: httpError(409, "Không nhận chấp nhận") };
  }

  for (const appointment of appointments) {
    const other = await waitlistRepository.findSlotRow(client, appointment.slot_id);
    if (
      other &&
      rangesOverlap(
        { date: slot.date, start: slot.start_time, end: slot.end_time },
        { date: other.date, start: other.start_time, end: other.end_time },
      )
    ) {
      await closeAndMaybeSelect(client, offer, "overlap");
      return { error: httpError(409, "Không nhận chấp nhận") };
    }
  }

  const updated = await waitlistRepository.updateOfferIfOpen(client, offer.id, "accepted", null);
  if (!updated) throw httpError(409, "Đề xuất đã kết thúc");
  const created = await appointmentRepository.create(client, {
    patientId: offer.patient_id,
    slotId: offer.slot_id,
    type: offer.type,
  });
  await slotRepository.updateStatus(client, offer.slot_id, "booked");
  await waitlistRepository.markEntryRemoved(client, offer.entry_id);
  await writeMessage(client, {
    audience: "patient",
    patientId: offer.patient_id,
    offerId: offer.id,
    slotId: offer.slot_id,
    sourceAppointmentId: offer.source_appointment_id,
    kind: "accepted",
  });
  await writeMessage(client, {
    audience: "staff",
    patientId: null,
    offerId: offer.id,
    slotId: offer.slot_id,
    sourceAppointmentId: offer.source_appointment_id,
    kind: "accepted",
  });
  return { appointmentId: created.id };
}

async function accept({ user, offerId }) {
  let slotId = null;
  let trackedOfferId = null;
  try {
    const outcome = await withTransaction(async (client) => {
      const preview = await waitlistRepository.findOfferById(client, offerId);
      if (preview) {
        slotId = preview.slot_id;
        trackedOfferId = preview.id;
      }
      return acceptInTransaction(client, user, offerId);
    });
    if (outcome.error) throw outcome.error;
    const appointmentId = outcome.appointmentId;
    const detailed = await appointmentRepository.findDetailedById(appointmentId);
    const client = await getClient();
    try {
      const offer = await readOffer(client, offerId, false);
      return { offer, appointment: publicAppointment(detailed) };
    } finally {
      client.release();
    }
  } catch (error) {
    if (error && error.code === "23505" && error.constraint === "one_active_appointment_per_slot") {
      if (slotId != null && trackedOfferId != null) {
        await withTransaction(async (client) => {
          await slotRepository.findForUpdate(client, slotId);
          const active = await waitlistRepository.listActiveAppointmentsOnSlot(client, slotId);
          if (active.length) {
            await waitlistRepository.updateOfferIfOpen(client, trackedOfferId, "closed", "not_valid");
          }
        });
      }
      throw httpError(409, "Suất đã có người nhận");
    }
    throw translateError(error);
  }
}

async function decline({ user, offerId }) {
  try {
    const result = await withTransaction(async (client) => {
      const existing = await loadOwnedOffer(client, user, offerId);
      await slotRepository.findForUpdate(client, existing.slot_id);
      const offer = await waitlistRepository.findOfferById(client, offerId);
      if (!offer) throw httpError(404, "Không tìm thấy đề xuất");
      if (offer.status !== "open") return { error: httpError(409, "Đề xuất đã kết thúc") };
      if (isPastExpiry(offer.expires_at)) {
        await expireOffer(client, offer.id);
        return { error: httpError(409, "Đề xuất đã kết thúc") };
      }
      const updated = await waitlistRepository.updateOfferIfOpen(client, offer.id, "declined", null);
      if (!updated) return { error: httpError(409, "Đề xuất đã kết thúc") };
      await writeMessage(client, {
        audience: "patient",
        patientId: offer.patient_id,
        offerId: offer.id,
        slotId: offer.slot_id,
        sourceAppointmentId: offer.source_appointment_id,
        kind: "declined",
      });
      await selectOne(client, {
        sourceAppointmentId: offer.source_appointment_id,
        slotId: offer.slot_id,
      });
      const row = await readOffer(client, offer.id, false);
      return { offer: row };
    });
    if (result.error) throw result.error;
    return { offer: result.offer };
  } catch (error) {
    throw translateError(error);
  }
}

async function respond({ user, offerId, choice }) {
  const id = toInt(offerId);
  if (id == null) throw httpError(404, "Không tìm thấy đề xuất");
  if (choice !== "chấp nhận" && choice !== "từ chối") {
    throw httpError(400, "Phản hồi không hợp lệ");
  }
  if (choice === "chấp nhận") {
    const data = await accept({ user, offerId: id });
    return { status: 200, data };
  }
  const data = await decline({ user, offerId: id });
  return { status: 200, data };
}

module.exports = {
  createEntry,
  setPriority,
  removeEntry,
  listMine,
  listForStaff,
  activate,
  respond,
};
