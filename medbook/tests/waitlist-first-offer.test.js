const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate, readSource } =
  createSession();

test("AC-10.18 a null priority is treated as normal and the earlier entry is invited for 15 minutes", async () => {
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

test("AC-10.1 urgent is invited ahead of a normal entry that has waited longer", async () => {
  const normal = await joinWaitlist(4, { doctorId: 1 });
  const urgent = await joinWaitlist(3, { doctorId: 1 });
  await query("update waitlist_entries set priority = 'urgent' where id = $1", [urgent.body.data.id]);
  await query(
    "update waitlist_entries set recorded_at = now() - interval '2 hours' where id = $1",
    [normal.body.data.id],
  );
  const slot = await createSlot({ date: "2099-06-04", startTime: "09:00", endTime: "09:30" });
  const appointmentId = await bookAndCancel(slot.id);
  const result = await activate(appointmentId, 2);
  assert.equal(result.response.status, 201);
  assert.equal(result.body.data.offer.patientId, urgent.body.data.patientId);
});

test("AC-10.2 cancelling a confirmed online appointment keeps that type on the offer", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ date: "2099-06-05", startTime: "16:00", endTime: "16:30" });
  const booked = await request("/api/appointments", {
    method: "POST",
    headers: headers(1),
    body: JSON.stringify({ slotId: slot.id, type: "online" }),
  });
  assert.equal(booked.response.status, 201);
  const confirmed = await request(`/api/appointments/${booked.body.data.id}/confirm`, {
    method: "POST",
    headers: headers(2),
    body: "{}",
  });
  assert.equal(confirmed.body.data.status, "confirmed");
  const cancelled = await request(`/api/appointments/${booked.body.data.id}/cancel`, {
    method: "POST",
    headers: headers(2),
    body: "{}",
  });
  assert.equal(cancelled.response.status, 200);
  const result = await activate(booked.body.data.id, 2);
  assert.equal(result.response.status, 201);
  assert.equal(result.body.data.offer.type, "online");
  assert.equal(result.body.data.offer.patientId, 2);
});

test("AC-10.4 floored minutes beat an earlier recording, then the earlier stamp, then the smaller patient id", async () => {
  const shorter = await joinWaitlist(3, { doctorId: 1 });
  const longer = await joinWaitlist(4, { doctorId: 1 });
  await query(
    "update waitlist_entries set recorded_at = now() - interval '2 minutes 50 seconds' where id = $1",
    [shorter.body.data.id],
  );
  await query(
    "update waitlist_entries set recorded_at = now() - interval '3 minutes 10 seconds' where id = $1",
    [longer.body.data.id],
  );
  const byMinutes = await createSlot({ date: "2099-06-06", startTime: "09:00", endTime: "09:30" });
  const byMinutesId = await bookAndCancel(byMinutes.id);
  const minuteResult = await activate(byMinutesId, 2);
  assert.equal(minuteResult.body.data.offer.patientId, longer.body.data.patientId);

  await query("delete from waitlist_messages");
  await query("delete from waitlist_offers");
  await query("delete from waitlist_entries");
  const later = await joinWaitlist(3, { doctorId: 1 });
  const earlier = await joinWaitlist(5, { doctorId: 1 });
  await query(
    "update waitlist_entries set recorded_at = now() - interval '4 minutes 10 seconds' where id = $1",
    [later.body.data.id],
  );
  await query(
    "update waitlist_entries set recorded_at = now() - interval '4 minutes 50 seconds' where id = $1",
    [earlier.body.data.id],
  );
  const byStamp = await createSlot({ date: "2099-06-07", startTime: "10:00", endTime: "10:30" });
  const byStampId = await bookAndCancel(byStamp.id, 6);
  const stampResult = await activate(byStampId, 2);
  assert.equal(stampResult.body.data.offer.patientId, earlier.body.data.patientId);

  await query("delete from waitlist_messages");
  await query("delete from waitlist_offers");
  await query("delete from waitlist_entries");
  const largerId = await joinWaitlist(4, { doctorId: 1 });
  const smallerId = await joinWaitlist(3, { doctorId: 1 });
  await query(
    "update waitlist_entries set recorded_at = timestamptz '2090-01-01 08:00:00+07' where doctor_id = 1 and status = 'active'",
  );
  const byId = await createSlot({ date: "2099-06-08", startTime: "11:00", endTime: "11:30" });
  const byIdAppointment = await bookAndCancel(byId.id, 6);
  const idResult = await activate(byIdAppointment, 2);
  assert.equal(idResult.body.data.offer.patientId, smallerId.body.data.patientId);
  assert.notEqual(idResult.body.data.offer.patientId, largerId.body.data.patientId);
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
