import { state, labels, waitlistCopy } from "../state.js";
import { api, el, escapeHtml, toast, updateMetric } from "../api.js";
import {
  appointmentChip,
  empty,
  monogram,
  onClick,
  renderRail,
} from "../ui.js";

export async function loadSpecializations() {
  state.specializations = await api("/api/specializations");
  el("specializationFilter").innerHTML = [
    '<option value="">Tất cả chuyên khoa</option>',
    ...state.specializations.map(
      (item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`,
    ),
  ].join("");
}

export async function loadDoctors() {
  const params = new URLSearchParams();
  if (el("specializationFilter").value) {
    params.set("specializationId", el("specializationFilter").value);
  }
  if (el("doctorSearch").value.trim()) params.set("q", el("doctorSearch").value.trim());

  state.doctors = await api(`/api/doctors?${params.toString()}`);
  updateMetric("doctorMetric", state.doctors.length);
  updateMetric("staffDoctorMetric", state.doctors.length);
  updateMetric(
    "patientSlotMetric",
    state.doctors.reduce((sum, doctor) => sum + Number(doctor.availableSlots || 0), 0),
  );

  const list = el("doctorList");
  list.innerHTML = state.doctors.length
    ? state.doctors
        .map((doctor) => {
          const free = Number(doctor.availableSlots || 0);
          return `
            <article class="doctor">
              <span class="doctor-mono" aria-hidden="true">${escapeHtml(monogram(doctor.name))}</span>
              <div class="doctor-main">
                <span class="doctor-name">${escapeHtml(doctor.name)}</span>
                <p class="doctor-meta">${escapeHtml(doctor.specialization)} · Phòng ${escapeHtml(doctor.room)}</p>
              </div>
              <p class="doctor-slots num ${free ? "" : "is-empty"}">
                <b>${escapeHtml(free)}</b>giờ trống
              </p>
              <button class="btn btn--quiet btn--sm" data-doctor="${escapeHtml(doctor.id)}">
                Xem giờ
              </button>
            </article>
          `;
        })
        .join("")
    : empty("Không có bác sĩ nào khớp bộ lọc hiện tại.");

  onClick(list, "[data-doctor]", (button) => loadSlots(Number(button.dataset.doctor)));
}

export async function loadSlots(doctorId = state.selectedDoctorId) {
  if (!doctorId) return;
  state.selectedDoctorId = doctorId;

  const date = el("slotDate").value;
  const slots = await api(
    `/api/doctors/${doctorId}/slots${date ? `?date=${encodeURIComponent(date)}` : ""}`,
  );

  const doctor = state.doctors.find((item) => item.id === doctorId);
  el("slotHint").textContent = doctor
    ? `${doctor.name} · ${doctor.specialization} · Phòng ${doctor.room}`
    : "Khung giờ còn trống";

  const list = el("slotList");
  renderRail(list, slots, {
    emptyText: "Bác sĩ này không còn giờ trống cho lựa chọn hiện tại.",
    row: (slot) => ({
      state: "is-open",
      body: `
        <span class="rail-main">
          <span class="rail-title">${escapeHtml(slot.doctorName)}</span>
          <span class="rail-meta">Phòng ${escapeHtml(slot.room)} · ${escapeHtml(slot.specialization)}</span>
        </span>
        <span class="rail-actions">
          <button class="btn btn--primary btn--sm" data-book="${escapeHtml(slot.id)}">Giữ chỗ</button>
        </span>
      `,
    }),
  });

  onClick(list, "[data-book]", (button) => bookAppointment(Number(button.dataset.book)));
}

export async function bookAppointment(slotId) {
  await api("/api/appointments", {
    method: "POST",
    body: JSON.stringify({ slotId, type: el("appointmentType").value }),
  });
  toast("Đã giữ chỗ, chờ nhân viên xác nhận");
  await Promise.all([loadSlots(), loadMyAppointments(), loadDoctors()]);
}

export async function loadMyAppointments() {
  if (state.user.role !== "patient") return;

  const appointments = await api("/api/my-appointments");
  updateMetric(
    "myAppointmentMetric",
    appointments.filter((item) => item.status !== "cancelled").length,
  );

  const list = el("myAppointments");
  renderRail(list, appointments, {
    emptyText: "Bạn chưa có lịch hẹn nào. Chọn một bác sĩ để bắt đầu.",
    row: (item) => ({
      state:
        item.status === "cancelled"
          ? "is-off"
          : item.status === "confirmed"
            ? "is-done"
            : "is-pending",
      body: `
        <span class="rail-main">
          <span class="rail-title">${escapeHtml(item.doctorName)}</span>
          <span class="rail-meta">
            ${escapeHtml(item.specialization)} · Phòng ${escapeHtml(item.room)} · ${escapeHtml(labels[item.type])}
          </span>
        </span>
        <span class="rail-actions">
          ${appointmentChip(item.status)}
          ${
            item.status === "cancelled"
              ? ""
              : `<button class="btn btn--danger btn--sm" data-cancel="${escapeHtml(item.id)}">Hủy</button>`
          }
        </span>
      `,
    }),
  });

  onClick(list, "[data-cancel]", (button) => cancelAppointment(Number(button.dataset.cancel)));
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

function targetOptions() {
  const doctors = state.doctors.map(
    (doctor) => `<option value="doctor:${escapeHtml(doctor.id)}">${escapeHtml(doctor.name)}</option>`,
  );
  const specs = state.specializations.map(
    (item) => `<option value="spec:${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`,
  );
  return [...doctors, ...specs].join("");
}

function priorityLabel(priority) {
  if (priority == null || priority === "normal") return "Thường";
  if (priority === "urgent") return "Khẩn";
  if (priority === "high") return "Ưu tiên";
  return priority;
}

function entryDestination(entry) {
  if (entry.doctorName) return entry.doctorName;
  if (entry.specializationName) return entry.specializationName;
  if (entry.doctorId != null) return `Bác sĩ ${entry.doctorId}`;
  return `Chuyên khoa ${entry.specializationId}`;
}

function offerOutcome(offer) {
  if (offer.status === "closed") {
    return waitlistCopy.closed[offer.closedReason] || "";
  }
  if (offer.status === "accepted") return waitlistCopy.patient.accepted;
  if (offer.status === "declined") return waitlistCopy.patient.declined;
  if (offer.status === "expired") return waitlistCopy.patient.expired;
  return waitlistCopy.offerStatus[offer.status] || "";
}

let patientWaitlistListening = false;

export async function loadPatientWaitlist() {
  if (!state.user || state.user.role !== "patient") return;
  if (!patientWaitlistListening) {
    patientWaitlistListening = true;
    window.addEventListener("medbook:reload", () => {
      loadPatientWaitlist().catch((error) => toast(error.message));
    });
  }

  const target = el("patientWaitlistTarget");
  const previous = target.value;
  target.innerHTML = targetOptions();
  if (previous) target.value = previous;

  const data = await api("/api/my-waitlist");
  const entries = el("patientWaitlistEntries");
  entries.innerHTML = data.entries.length
    ? data.entries
        .map((entry) => {
          return `
            <article class="rail-card">
              <span class="rail-title">${escapeHtml(entryDestination(entry))}</span>
              <span class="rail-meta">${escapeHtml(priorityLabel(entry.priority))} · ${escapeHtml(entry.recordedAt)}</span>
              <button class="btn btn--danger btn--sm" type="button" data-remove="${escapeHtml(entry.id)}">Gỡ</button>
            </article>`;
        })
        .join("")
    : `<p class="empty">Chưa có dòng chờ.</p>`;

  const offers = el("patientWaitlistOffers");
  offers.innerHTML = data.offers.length
    ? data.offers
        .map((offer) => {
          const actions =
            offer.status === "open"
              ? `<button class="btn btn--primary btn--sm" type="button" data-accept="${escapeHtml(offer.id)}">Chấp nhận</button>
                 <button class="btn btn--danger btn--sm" type="button" data-decline="${escapeHtml(offer.id)}">Từ chối</button>`
              : "";
          return `
            <article class="rail-card">
              <span class="rail-title">${escapeHtml(offer.doctorName || "")} · ${escapeHtml(offer.specialization || "")}</span>
              <span class="rail-meta">${escapeHtml(offer.date)} ${escapeHtml(offer.startTime)}–${escapeHtml(offer.endTime)} · ${escapeHtml(labels[offer.type] || offer.type)} · hạn ${escapeHtml(offer.expiresAt)}</span>
              <span class="rail-meta">${escapeHtml(offerOutcome(offer))}</span>
              ${actions}
            </article>`;
        })
        .join("")
    : `<p class="empty">Chưa có đề xuất.</p>`;

  const messages = el("patientWaitlistMessages");
  messages.innerHTML = data.messages.length
    ? data.messages
        .map((message) => {
          const sentence =
            message.kind === "accepted"
              ? waitlistCopy.patient.accepted
              : message.kind === "declined"
                ? waitlistCopy.patient.declined
                : message.kind === "expired"
                  ? waitlistCopy.patient.expired
                  : "";
          return `<p class="rail-meta">${escapeHtml(sentence)}</p>`;
        })
        .join("")
    : "";

  onClick(entries, "[data-remove]", async (button) => {
    await api(`/api/waitlist-entries/${button.dataset.remove}/remove`, { method: "POST", body: "{}" });
    toast("Đã gỡ dòng chờ");
    await loadPatientWaitlist();
  });
  onClick(offers, "[data-accept]", async (button) => {
    await api(`/api/waitlist-offers/${button.dataset.accept}/respond`, {
      method: "POST",
      body: JSON.stringify({ choice: "chấp nhận" }),
    });
    toast("Đã chấp nhận đề xuất");
    window.dispatchEvent(new CustomEvent("medbook:reload"));
  });
  onClick(offers, "[data-decline]", async (button) => {
    await api(`/api/waitlist-offers/${button.dataset.decline}/respond`, {
      method: "POST",
      body: JSON.stringify({ choice: "từ chối" }),
    });
    toast("Đã từ chối đề xuất");
    await loadPatientWaitlist();
  });
}

const patientForm = el("patientWaitlistForm");
if (patientForm) {
  patientForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const value = el("patientWaitlistTarget").value;
      const body = {};
      if (value.startsWith("doctor:")) body.doctorId = Number(value.slice(7));
      if (value.startsWith("spec:")) body.specializationId = Number(value.slice(5));
      await api("/api/waitlist-entries", { method: "POST", body: JSON.stringify(body) });
      toast("Đã ghi danh");
      await loadPatientWaitlist();
    } catch (error) {
      toast(error.message);
    }
  });
}
