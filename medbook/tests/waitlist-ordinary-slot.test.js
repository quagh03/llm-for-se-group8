const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate, readSource } =
  createSession();

test("AC-11.1 no candidate is only visible to staff and the slot stays available", async () => {
  const slot = await createSlot({ date: "2099-02-01" });
  const appointmentId = await bookAndCancel(slot.id);
  const result = await activate(appointmentId, 2);
  assert.equal(result.response.status, 200);
  assert.equal(result.body.data.offer, null);
  assert.equal(result.body.data.message.kind, "no_candidate");
  const patient = await activate(appointmentId, 1);
  assert.deepEqual(patient.body.data, { ok: true });
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.ok(staff.body.data.messages.some((item) => item.kind === "no_candidate"));
  await joinWaitlist(3, { doctorId: 1 });
  const mine = await request("/api/my-waitlist", { headers: headers(3) });
  assert.equal(mine.body.data.messages.some((item) => item.kind === "no_candidate"), false);
  const slotRow = await query("select status from slots where id = $1", [slot.id]);
  assert.equal(slotRow[0].status, "available");
});

test("AC-11.2 exhausted is the message when everyone has declined", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ date: "2099-02-02", startTime: "10:00", endTime: "10:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 2);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.ok(staff.body.data.messages.some((item) => item.kind === "exhausted"));
  assert.equal(staff.body.data.offers.some((item) => item.status === "open"), false);
  const slotRow = await query("select status from slots where id = $1", [slot.id]);
  assert.equal(slotRow[0].status, "available");
});

test("AC-11.2 a decline plus a skipped overlap is exhausted, not no candidate", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const blocking = await createSlot({
    doctorId: 2,
    date: "2099-07-01",
    startTime: "09:00",
    endTime: "09:30",
  });
  const booked = await request("/api/appointments", {
    method: "POST",
    headers: headers(4),
    body: JSON.stringify({ slotId: blocking.id, type: "in_person" }),
  });
  assert.equal(booked.response.status, 201);
  const slot = await createSlot({ date: "2099-07-01", startTime: "09:00", endTime: "09:30" });
  const appointmentId = await bookAndCancel(slot.id);
  const first = await activate(appointmentId, 2);
  assert.equal(first.body.data.offer.patientId, 2);
  const offer = first.body.data.offer;
  const declined = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  assert.equal(declined.response.status, 200);
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.ok(staff.body.data.messages.some((item) => item.kind === "exhausted"));
  assert.equal(staff.body.data.offers.some((item) => item.status === "open"), false);
});

test("AC-11.3 an open offer hides the two ordinary-slot sentences", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ date: "2099-02-03" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 2);
  await query(
    `insert into waitlist_messages (audience, slot_id, source_appointment_id, kind)
     select 'staff', slot_id, source_appointment_id, 'no_candidate' from waitlist_offers`,
  );
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.equal(staff.body.data.offers.some((item) => item.status === "open"), true);
  assert.equal(staff.body.data.messages.some((item) => item.kind === "no_candidate"), false);
  const view = readSource("public", "js", "views", "staff.js");
  const state = readSource("public", "js", "state.js");
  assert.equal(view.includes("waitlistCopy.staff"), true);
  assert.equal(state.includes("không có người chờ phù hợp"), true);
  assert.equal(state.includes("đã xét hết danh sách, không ai nhận"), true);
});
