const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate, readSource } =
  createSession();

test("AC-10.1 AC-10.2 AC-10.4 and AC-10.18 the first offer is one person for 15 minutes", async () => {
  await joinWaitlist(4, { doctorId: 1 });
  await joinWaitlist(3, { doctorId: 1 });
  await query("update waitlist_entries set priority = null where patient_id = 2 and doctor_id = 1");
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id, 1, "online");
  const patientCall = await activate(appointmentId, 1);
  assert.equal(patientCall.response.status, 200);
  assert.deepEqual(patientCall.body.data, { ok: true });
  const staffCall = await activate(appointmentId, 2);
  assert.equal(staffCall.response.status, 200);
  assert.equal(staffCall.body.data.offer.patientId, 3);
  assert.equal(staffCall.body.data.offer.type, "online");
  const row = await query(
    "select status, type, expires_at, slot_id from waitlist_offers where status = 'open'",
  );
  assert.equal(row.length, 1);
  assert.equal(row[0].type, "online");
  const minutes = (new Date(row[0].expires_at).getTime() - Date.now()) / 60000;
  assert.ok(minutes > 14 && minutes <= 15.1);
  const slotRow = await query("select status from slots where id = $1", [slot.id]);
  assert.equal(slotRow[0].status, "available");
  const entry = await query(
    "select status from waitlist_entries where patient_id = 2 and doctor_id = 1",
  );
  assert.equal(entry[0].status, "active");
  const messages = await query(
    "select audience, kind from waitlist_messages where source_appointment_id = $1 order by id",
    [appointmentId],
  );
  assert.equal(messages.length, 2);
  const invited = await request("/api/my-waitlist", { headers: headers(4) });
  assert.equal(invited.body.data.offers.length, 1);
  const other = await request("/api/my-waitlist", { headers: headers(3) });
  assert.equal(other.body.data.offers.length, 0);
  const cancelBody = await request(`/api/appointments/${appointmentId}/cancel`, {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  assert.equal(cancelBody.response.status, 409);
  assert.equal(cancelBody.body.error, "Lịch hẹn đã bị hủy");
});

test("AC-10.3 only the matching doctor or specialization is considered", async () => {
  await joinWaitlist(5, { doctorId: 2 });
  await joinWaitlist(3, { specializationId: 1 });
  const slot = await createSlot({ doctorId: 1, startTime: "10:00", endTime: "10:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 2);
  const offer = await query("select patient_id from waitlist_offers where status = 'open'");
  assert.equal(offer[0].patient_id, 2);
});

test("the view calls activation once after a successful cancel and reloads", async () => {
  const patient = readSource("public", "js", "views", "patient.js");
  const staff = readSource("public", "js", "views", "staff.js");
  const main = readSource("public", "js", "main.js");
  for (const source of [patient, staff]) {
    const start = source.indexOf("export async function cancelAppointment");
    const fn = source.slice(start, source.indexOf("export async function", start + 10));
    assert.ok(fn.indexOf("/cancel") < fn.indexOf("Đã hủy lịch hẹn"));
    assert.ok(fn.indexOf("Đã hủy lịch hẹn") < fn.indexOf("/api/waitlist/activations"));
    assert.ok(fn.indexOf("/api/waitlist/activations") < fn.indexOf("medbook:reload"));
    assert.equal(fn.includes("if (!ok) await activate();"), true);
  }
  assert.equal(main.includes("loadPatientWaitlist"), true);
  assert.equal(main.includes("loadStaffWaitlist"), true);
  assert.equal(main.includes('["patientWaitlist", "Danh sách chờ"]'), true);
});
