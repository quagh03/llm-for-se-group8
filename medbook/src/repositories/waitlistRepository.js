async function findPatientById(client, id) {
  const result = await client.query("select id, name from patients where id = $1", [id]);
  return result.rows[0] || null;
}

async function findDoctorById(client, id) {
  const result = await client.query(
    "select id, name, specialization_id from doctors where id = $1",
    [id],
  );
  return result.rows[0] || null;
}

async function findSpecializationById(client, id) {
  const result = await client.query("select id, name from specializations where id = $1", [id]);
  return result.rows[0] || null;
}

async function insertEntry(client, patientId, doctorId, specializationId, priority) {
  const result = await client.query(
    `insert into waitlist_entries (patient_id, doctor_id, specialization_id, priority)
     values ($1, $2, $3, $4)
     returning id`,
    [patientId, doctorId, specializationId, priority],
  );
  return result.rows[0] || null;
}

async function findEntryById(client, id) {
  const result = await client.query(
    `select id, patient_id, doctor_id, specialization_id, priority, recorded_at, status
     from waitlist_entries
     where id = $1`,
    [id],
  );
  return result.rows[0] || null;
}

async function findEntryForRead(client, id) {
  const result = await client.query(
    `select e.id, e.patient_id as "patientId", p.name as "patientName",
            e.doctor_id as "doctorId", d.name as "doctorName",
            e.specialization_id as "specializationId", sp.name as "specializationName",
            e.priority, e.status,
            to_char(e.recorded_at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' as "recordedAt"
     from waitlist_entries e
     join patients p on p.id = e.patient_id
     left join doctors d on d.id = e.doctor_id
     left join specializations sp on sp.id = e.specialization_id
     where e.id = $1`,
    [id],
  );
  return result.rows[0] || null;
}

async function listActiveEntries(client) {
  const result = await client.query(
    `select id, patient_id, doctor_id, specialization_id, priority, recorded_at, status
     from waitlist_entries
     where status = 'active'
     order by recorded_at, id`,
  );
  return result.rows;
}

async function updateEntryPriority(client, id, priority) {
  const result = await client.query(
    `update waitlist_entries
     set priority = $2
     where id = $1 and status = 'active'
     returning id`,
    [id, priority],
  );
  return result.rows[0] || null;
}

async function markEntryRemoved(client, id) {
  const result = await client.query(
    `update waitlist_entries
     set status = 'removed'
     where id = $1 and status = 'active'
     returning id`,
    [id],
  );
  return result.rows[0] || null;
}

async function insertOffer(client, values) {
  const result = await client.query(
    `insert into waitlist_offers (
       source_appointment_id, patient_id, entry_id, slot_id,
       doctor_id, specialization_id, date, start_time, end_time, type, expires_at
     ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
     returning id`,
    [
      values.sourceAppointmentId,
      values.patientId,
      values.entryId,
      values.slotId,
      values.doctorId,
      values.specializationId,
      values.date,
      values.startTime,
      values.endTime,
      values.type,
      values.expiresAt,
    ],
  );
  return result.rows[0] || null;
}

async function updateOfferIfOpen(client, id, status, closedReason) {
  const result = await client.query(
    `update waitlist_offers
     set status = $2, closed_reason = $3
     where id = $1 and status = 'open'
     returning id`,
    [id, status, closedReason],
  );
  return result.rows[0] || null;
}

async function findOpenOfferByEntryId(client, entryId) {
  const result = await client.query(
    `select id, slot_id, patient_id, entry_id, status
     from waitlist_offers
     where entry_id = $1 and status = 'open'`,
    [entryId],
  );
  return result.rows[0] || null;
}

async function findOpenOfferByPatientId(client, patientId) {
  const result = await client.query(
    `select id from waitlist_offers
     where patient_id = $1 and status = 'open'`,
    [patientId],
  );
  return result.rows[0] || null;
}

async function findOpenOfferBySlotId(client, slotId) {
  const result = await client.query(
    `select id from waitlist_offers
     where slot_id = $1 and status = 'open'`,
    [slotId],
  );
  return result.rows[0] || null;
}

async function listDeclinedOrExpiredForPatientSlot(client, patientId, slotId) {
  const result = await client.query(
    `select id, status from waitlist_offers
     where patient_id = $1 and slot_id = $2 and status in ('declined', 'expired')`,
    [patientId, slotId],
  );
  return result.rows;
}

async function findOfferById(client, id) {
  const result = await client.query(
    `select id, source_appointment_id, patient_id, entry_id, slot_id,
            doctor_id, specialization_id, date, start_time, end_time, type,
            expires_at, status, closed_reason
     from waitlist_offers
     where id = $1`,
    [id],
  );
  return result.rows[0] || null;
}

async function listOfferIdsBySource(client, sourceAppointmentId) {
  const result = await client.query(
    `select id, status from waitlist_offers
     where source_appointment_id = $1
     order by id`,
    [sourceAppointmentId],
  );
  return result.rows;
}

async function insertMessage(client, values) {
  const result = await client.query(
    `insert into waitlist_messages (
       audience, patient_id, offer_id, slot_id, source_appointment_id, kind
     ) values ($1, $2, $3, $4, $5, $6)
     returning id`,
    [
      values.audience,
      values.patientId,
      values.offerId,
      values.slotId,
      values.sourceAppointmentId,
      values.kind,
    ],
  );
  return result.rows[0] || null;
}

async function findChainBySourceAppointment(client, sourceAppointmentId) {
  const result = await client.query(
    `select id from waitlist_offers where source_appointment_id = $1
     union all
     select id from waitlist_messages where source_appointment_id = $1
     limit 1`,
    [sourceAppointmentId],
  );
  return result.rows[0] || null;
}

async function listMessageIdsBySource(client, sourceAppointmentId) {
  const result = await client.query(
    `select id, audience from waitlist_messages
     where source_appointment_id = $1
     order by id`,
    [sourceAppointmentId],
  );
  return result.rows;
}

async function findSlotRow(client, id) {
  const result = await client.query(
    `select s.id, s.doctor_id, s.date, s.start_time, s.end_time, s.status,
            d.id as doctor_exists, d.specialization_id, d.name as doctor_name,
            sp.id as specialization_exists, sp.name as specialization_name
     from slots s
     left join doctors d on d.id = s.doctor_id
     left join specializations sp on sp.id = d.specialization_id
     where s.id = $1`,
    [id],
  );
  return result.rows[0] || null;
}

async function listSlotsByDoctor(client, doctorId) {
  const result = await client.query(
    `select id, doctor_id, date, start_time, end_time, status
     from slots
     where doctor_id = $1
     order by date, start_time, id`,
    [doctorId],
  );
  return result.rows;
}

async function listActiveAppointmentsByPatient(client, patientId) {
  const result = await client.query(
    `select a.id, a.patient_id, a.slot_id, a.status, a.type
     from appointments a
     where a.patient_id = $1 and a.status in ('booked', 'confirmed')
     order by a.id`,
    [patientId],
  );
  return result.rows;
}

async function lockActiveAppointmentsByPatient(client, patientId) {
  const result = await client.query(
    `select a.id, a.patient_id, a.slot_id, a.status, a.type
     from appointments a
     where a.patient_id = $1 and a.status in ('booked', 'confirmed')
     order by a.id
     for update`,
    [patientId],
  );
  return result.rows;
}

async function listActiveAppointmentsOnSlot(client, slotId) {
  const result = await client.query(
    `select id from appointments
     where slot_id = $1 and status in ('booked', 'confirmed')`,
    [slotId],
  );
  return result.rows;
}

async function findAppointmentForActivation(client, id) {
  const result = await client.query(
    `select a.id, a.patient_id, a.slot_id, a.status, a.type,
            s.doctor_id, s.date, s.start_time, s.end_time, s.status as slot_status,
            d.id as doctor_exists, d.specialization_id
     from appointments a
     join slots s on s.id = a.slot_id
     left join doctors d on d.id = s.doctor_id
     where a.id = $1`,
    [id],
  );
  return result.rows[0] || null;
}

async function listEntriesForRead(client, patientId) {
  const result = await client.query(
    `select e.id, e.patient_id as "patientId", p.name as "patientName",
            e.doctor_id as "doctorId", d.name as "doctorName",
            e.specialization_id as "specializationId", sp.name as "specializationName",
            e.priority, e.status,
            to_char(e.recorded_at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' as "recordedAt"
     from waitlist_entries e
     join patients p on p.id = e.patient_id
     left join doctors d on d.id = e.doctor_id
     left join specializations sp on sp.id = e.specialization_id
     where e.status = 'active'
       and ($1::int is null or e.patient_id = $1)
     order by e.recorded_at, e.id`,
    [patientId],
  );
  return result.rows;
}

async function listOffersForRead(client, patientId) {
  const result = await client.query(
    `select o.id, o.patient_id as "patientId", p.name as "patientName",
            d.name as "doctorName", sp.name as specialization,
            to_char(o.date, 'YYYY-MM-DD') as date,
            to_char(o.start_time, 'HH24:MI') as "startTime",
            to_char(o.end_time, 'HH24:MI') as "endTime",
            o.type, o.status, o.closed_reason as "closedReason", o.slot_id as "slotId",
            to_char(o.expires_at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' as "expiresAt",
            pm.status as "patientMessageStatus"
     from waitlist_offers o
     join patients p on p.id = o.patient_id
     left join doctors d on d.id = o.doctor_id
     left join specializations sp on sp.id = o.specialization_id
     left join lateral (
       select status from waitlist_messages
       where offer_id = o.id and audience = 'patient'
       order by id desc
       limit 1
     ) pm on true
     where ($1::int is null or o.patient_id = $1)
     order by o.id`,
    [patientId],
  );
  return result.rows;
}

async function listMessagesForRead(client, audience, patientId) {
  const result = await client.query(
    `select id, audience, kind, status,
            slot_id as "slotId", offer_id as "offerId",
            to_char(created_at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' as "createdAt"
     from waitlist_messages
     where audience = $1
       and ($2::int is null or patient_id = $2)
     order by id`,
    [audience, patientId],
  );
  return result.rows;
}

module.exports = {
  findPatientById,
  findDoctorById,
  findSpecializationById,
  insertEntry,
  findEntryById,
  findEntryForRead,
  listActiveEntries,
  updateEntryPriority,
  markEntryRemoved,
  insertOffer,
  updateOfferIfOpen,
  findOpenOfferByEntryId,
  findOpenOfferByPatientId,
  findOpenOfferBySlotId,
  listDeclinedOrExpiredForPatientSlot,
  findOfferById,
  listOfferIdsBySource,
  insertMessage,
  findChainBySourceAppointment,
  listMessageIdsBySource,
  findSlotRow,
  listSlotsByDoctor,
  listActiveAppointmentsByPatient,
  lockActiveAppointmentsByPatient,
  listActiveAppointmentsOnSlot,
  findAppointmentForActivation,
  listEntriesForRead,
  listOffersForRead,
  listMessagesForRead,
};
