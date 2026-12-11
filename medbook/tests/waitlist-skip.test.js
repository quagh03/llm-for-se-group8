const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate } =
  createSession();

test("AC-10.12 a strange priority is skipped and kept for staff to fix", async () => {
  const strange = await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  await query("update waitlist_entries set priority = 'later' where id = $1", [strange.body.data.id]);
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id);
  const result = await activate(appointmentId, 2);
  assert.equal(result.body.data.offer.patientId, 3);
  const kept = await query("select priority, status from waitlist_entries where id = $1", [
    strange.body.data.id,
  ]);
  assert.equal(kept[0].priority, "later");
  assert.equal(kept[0].status, "active");
});

test("AC-10.14 touching one endpoint is not an overlap, a real overlap is skipped", async () => {
  const early = await createSlot({ doctorId: 2, date: "2099-04-01", startTime: "08:00", endTime: "08:30" });
  await request("/api/appointments", {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ slotId: early.id, type: "in_person" }),
  });
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const slot = await createSlot({ doctorId: 1, date: "2099-04-01", startTime: "08:30", endTime: "09:00" });
  const appointmentId = await bookAndCancel(slot.id, 1);
  const result = await activate(appointmentId, 2);
  assert.equal(result.body.data.offer.patientId, 2);

  const overlap = await createSlot({ doctorId: 2, date: "2099-04-02", startTime: "10:00", endTime: "10:30" });
  await request("/api/appointments", {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ slotId: overlap.id, type: "online" }),
  });
  await query("delete from waitlist_messages");
  await query("delete from waitlist_offers");
  await query("delete from waitlist_entries");
  await joinWaitlist(3, { doctorId: 5 });
  await joinWaitlist(5, { doctorId: 5 });
  const next = await createSlot({ doctorId: 5, date: "2099-04-02", startTime: "10:15", endTime: "10:45" });
  const nextId = await bookAndCancel(next.id, 6);
  const skipped = await activate(nextId, 2);
  assert.equal(skipped.body.data.offer.patientId, 4);
});

test("AC-10.15 an open offer elsewhere is kept and the next person is invited", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const first = await createSlot({ date: "2099-05-01", startTime: "09:00", endTime: "09:30" });
  const firstId = await bookAndCancel(first.id, 1);
  await activate(firstId, 2);
  const held = await query("select id, patient_id, status from waitlist_offers where slot_id = $1", [first.id]);
  const second = await createSlot({ date: "2099-05-02", startTime: "09:00", endTime: "09:30" });
  const secondId = await bookAndCancel(second.id, 5);
  const result = await activate(secondId, 2);
  assert.equal(result.body.data.offer.patientId, 3);
  const still = await query("select status from waitlist_offers where id = $1", [held[0].id]);
  assert.equal(still[0].status, "open");
});

test("AC-10.16 an active appointment on the slot stops selection", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ date: "2099-05-03" });
  const appointmentId = await bookAndCancel(slot.id, 1);
  await request("/api/appointments", {
    method: "POST",
    headers: headers(4),
    body: JSON.stringify({ slotId: slot.id, type: "in_person" }),
  });
  const result = await activate(appointmentId, 2);
  assert.equal(result.body.data.offer, null);
  assert.equal(result.body.data.message.kind, "invalid_target");
  const kinds = await query(
    "select kind from waitlist_messages where source_appointment_id = $1",
    [appointmentId],
  );
  assert.equal(kinds.some((row) => row.kind === "no_candidate" || row.kind === "exhausted"), false);
  const appointments = await query(
    "select count(*)::int as n from appointments where slot_id = $1 and status in ('booked', 'confirmed')",
    [slot.id],
  );
  assert.equal(appointments[0].n, 1);
});
