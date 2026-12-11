import { state, labels, waitlistCopy } from "../state.js";
import { api, el, escapeHtml, toast, updateMetric } from "../api.js";
import { appointmentChip, onClick, renderRail, slotChip } from "../ui.js";

export function renderSlotDoctorOptions() {
  el("slotDoctor").innerHTML = state.doctors.length
    ? state.doctors
        .map(
          (doctor) =>
            `<option value="${escapeHtml(doctor.id)}">${escapeHtml(doctor.name)} · ${escapeHtml(doctor.specialization)}</option>`,
        )
        .join("")
    : '<option value="">Chưa có bác sĩ</option>';
}

export async function loadStaffAppointments() {
  if (state.user.role !== "staff") return;

  const date = el("staffDate").value;
  const appointments = await api(
    `/api/appointments${date ? `?date=${encodeURIComponent(date)}` : ""}`,
  );
  updateMetric("staffAppointmentMetric", appointments.length);

  const list = el("staffAppointments");
  renderRail(list, appointments, {
    emptyText: "Không có lịch hẹn nào trong ngày đã chọn.",
    row: (item) => ({
      state:
        item.status === "cancelled"
          ? "is-off"
          : item.status === "confirmed"
            ? "is-done"
            : "is-pending",
      body: `
        <span class="rail-main">
          <span class="rail-title">${escapeHtml(item.patientName)} · ${escapeHtml(item.doctorName)}</span>
          <span class="rail-meta">
            <span class="mono">${escapeHtml(item.patientPhone)}</span>
            · Phòng ${escapeHtml(item.room)} · ${escapeHtml(labels[item.type])}
          </span>
        </span>
        <span class="rail-actions">
          ${appointmentChip(item.status)}
          ${
            item.status === "booked"
              ? `<button class="btn btn--primary btn--sm" data-confirm="${escapeHtml(item.id)}">Xác nhận</button>`
              : ""
          }
          ${
            item.status === "cancelled"
              ? ""
              : `<button class="btn btn--danger btn--sm" data-cancel="${escapeHtml(item.id)}">Hủy</button>`
          }
        </span>
      `,
    }),
  });

  onClick(list, "[data-confirm]", (button) => confirmAppointment(Number(button.dataset.confirm)));
  onClick(list, "[data-cancel]", (button) => cancelAppointment(Number(button.dataset.cancel)));
}

export async function confirmAppointment(id) {
  await api(`/api/appointments/${id}/confirm`, { method: "POST", body: "{}" });
  toast("Đã xác nhận lịch hẹn");
  window.dispatchEvent(new CustomEvent("medbook:reload"));
}

export async function cancelAppointment(id) {
  await api(`/api/appointments/${id}/cancel`, { method: "POST", body: "{}" });
  toast("Đã hủy lịch hẹn");
  const activate = async () => {
    try {
      await api("/api/waitlist/activations", {
        method: "POST",
        body: JSON.stringify({ appointmentId: id }),
      });
      return true;
    } catch (error) {
      const message = error.message && error.message.trim()
        ? error.message
        : "Không kích hoạt được danh sách chờ";
      toast(message);
      return false;
    }
  };
  const ok = await activate();
  if (!ok) await activate();
  window.dispatchEvent(new CustomEvent("medbook:reload"));
}

function entryDestination(entry) {
  if (entry.doctorName) return entry.doctorName;
  if (entry.specializationName) return entry.specializationName;
  if (entry.doctorId != null) return `Bác sĩ ${entry.doctorId}`;
  return `Chuyên khoa ${entry.specializationId}`;
}

function priorityLabel(priority) {
  if (priority == null || priority === "normal") return "Thường";
  if (priority === "urgent") return "Khẩn";
  if (priority === "high") return "Ưu tiên";
  return priority;
}

function staffOfferOutcome(offer) {
  if (offer.status === "closed") return waitlistCopy.closed[offer.closedReason] || "";
  return waitlistCopy.offerStatus[offer.status] || "";
}

function staffMessageSentence(message, offers) {
  if (message.kind === "invited") {
    const offer = offers.find((item) => item.id === message.offerId);
    return `${waitlistCopy.staff.invited}${offer ? offer.patientName : ""}`;
  }
  return waitlistCopy.staff[message.kind] || "";
}

let staffWaitlistListening = false;

export async function loadStaffWaitlist() {
  if (!state.user || state.user.role !== "staff") return;
  if (!staffWaitlistListening) {
    staffWaitlistListening = true;
    window.addEventListener("medbook:reload", () => {
      loadStaffWaitlist().catch((error) => toast(error.message));
    });
  }

  const target = el("staffWaitlistTarget");
  const previous = target.value;
  const doctors = state.doctors.map(
    (doctor) => `<option value="doctor:${escapeHtml(doctor.id)}">${escapeHtml(doctor.name)}</option>`,
  );
  const specs = state.specializations.map(
    (item) => `<option value="spec:${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`,
  );
  target.innerHTML = [...doctors, ...specs].join("");
  if (previous) target.value = previous;

  const data = await api("/api/waitlist");
  const entries = el("staffWaitlistEntries");
  entries.innerHTML = data.entries.length
    ? data.entries
        .map((entry) => {
          return `
            <article class="rail-card">
              <span class="rail-title">${escapeHtml(entry.patientName)} · ${escapeHtml(entryDestination(entry))}</span>
              <span class="rail-meta">${escapeHtml(priorityLabel(entry.priority))}</span>
              <button class="btn btn--quiet btn--sm" type="button" data-priority="urgent" data-entry="${escapeHtml(entry.id)}">Khẩn</button>
              <button class="btn btn--quiet btn--sm" type="button" data-priority="high" data-entry="${escapeHtml(entry.id)}">Ưu tiên</button>
              <button class="btn btn--quiet btn--sm" type="button" data-priority="normal" data-entry="${escapeHtml(entry.id)}">Thường</button>
              <button class="btn btn--danger btn--sm" type="button" data-remove="${escapeHtml(entry.id)}">Gỡ</button>
            </article>`;
        })
        .join("")
    : `<p class="empty">Chưa có dòng chờ.</p>`;

  const offers = el("staffWaitlistOffers");
  offers.innerHTML = data.offers.length
    ? data.offers
        .map((offer) => {
          const delivery = offer.patientMessageStatus === "not_delivered" ? waitlistCopy.notDelivered : "";
          return `
            <article class="rail-card">
              <span class="rail-title">${escapeHtml(offer.patientName)} · ${escapeHtml(offer.doctorName || "")}</span>
              <span class="rail-meta">${escapeHtml(offer.date)} ${escapeHtml(offer.startTime)}–${escapeHtml(offer.endTime)} · ${escapeHtml(labels[offer.type] || offer.type)} · hạn ${escapeHtml(offer.expiresAt)}</span>
              <span class="rail-meta">${escapeHtml(staffOfferOutcome(offer))} ${escapeHtml(delivery)}</span>
            </article>`;
        })
        .join("")
    : `<p class="empty">Chưa có đề xuất.</p>`;

  const messages = el("staffWaitlistMessages");
  messages.innerHTML = data.messages.length
    ? data.messages
        .map(
          (message) =>
            `<p class="rail-meta">${escapeHtml(staffMessageSentence(message, data.offers))}</p>`,
        )
        .join("")
    : "";

  onClick(entries, "[data-remove]", async (button) => {
    await api(`/api/waitlist-entries/${button.dataset.remove}/remove`, { method: "POST", body: "{}" });
    toast("Đã gỡ dòng chờ");
    await loadStaffWaitlist();
  });
  onClick(entries, "[data-priority]", async (button) => {
    await api(`/api/waitlist-entries/${button.dataset.entry}/priority`, {
      method: "POST",
      body: JSON.stringify({ priority: button.dataset.priority }),
    });
    toast("Đã gán mức");
    await loadStaffWaitlist();
  });
}

const staffForm = el("staffWaitlistForm");
if (staffForm) {
  staffForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const value = el("staffWaitlistTarget").value;
      const body = { patientId: Number(el("staffWaitlistPatientId").value) };
      if (value.startsWith("doctor:")) body.doctorId = Number(value.slice(7));
      if (value.startsWith("spec:")) body.specializationId = Number(value.slice(5));
      await api("/api/waitlist-entries", { method: "POST", body: JSON.stringify(body) });
      toast("Đã ghi giúp");
      await loadStaffWaitlist();
    } catch (error) {
      toast(error.message);
    }
  });
}

export async function loadManageSlots() {
  if (state.user.role !== "staff") return;

  const date = el("staffDate").value;
  const slots = await api(`/api/slots${date ? `?date=${encodeURIComponent(date)}` : ""}`);
  updateMetric(
    "availableSlotMetric",
    slots.filter((slot) => slot.status === "available").length,
  );

  const list = el("manageSlots");
  renderRail(list, slots, {
    emptyText: "Chưa có khung giờ nào cho ngày này. Thêm một khung giờ ở trên.",
    row: (slot) => ({
      state: slot.status === "available" ? "is-open" : "is-taken",
      body: `
        <span class="rail-main">
          <span class="rail-title">${escapeHtml(slot.doctorName)}</span>
          <span class="rail-meta">Phòng ${escapeHtml(slot.room)} · ${escapeHtml(slot.specialization)}</span>
        </span>
        <span class="rail-actions">
          ${slotChip(slot.status)}
          <button
            class="btn btn--quiet btn--sm"
            data-toggle-slot="${escapeHtml(slot.id)}"
            data-status="${slot.status === "available" ? "booked" : "available"}"
          >
            ${slot.status === "available" ? "Chặn giờ" : "Mở lại"}
          </button>
        </span>
      `,
    }),
  });

  onClick(list, "[data-toggle-slot]", (button) =>
    updateSlot(Number(button.dataset.toggleSlot), { status: button.dataset.status }),
  );
}

export async function createSlot(event) {
  event.preventDefault();
  await api("/api/slots", {
    method: "POST",
    body: JSON.stringify({
      doctorId: Number(el("slotDoctor").value),
      date: el("newSlotDate").value,
      startTime: el("newSlotStart").value,
      endTime: el("newSlotEnd").value,
    }),
  });
  toast("Đã thêm khung giờ");
  await loadManageSlots();
}

export async function updateSlot(id, changes) {
  await api(`/api/slots/${id}`, { method: "PUT", body: JSON.stringify(changes) });
  toast(changes.status === "available" ? "Đã mở lại khung giờ" : "Đã chặn khung giờ");
  await loadManageSlots();
}
