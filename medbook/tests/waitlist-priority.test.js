const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate } =
  createSession();

async function priority(id, value, userId = 2) {
  return request(`/api/waitlist-entries/${id}/priority`, {
    method: "POST",
    headers: headers(userId),
    body: JSON.stringify(value === undefined ? {} : { priority: value }),
  });
}

test("AC-08.1 urgent is stored and is offered before normal", async () => {
  const normal = await joinWaitlist(3, { doctorId: 1 });
  const urgent = await joinWaitlist(4, { doctorId: 1 });
  const set = await priority(urgent.body.data.id, "urgent");
  assert.equal(set.response.status, 200);
  assert.equal(set.body.data.priority, "urgent");
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id);
  const staffActivation = await activate(appointmentId, 2);
  assert.equal(staffActivation.response.status, 201);
  assert.equal(staffActivation.body.data.offer.patientId, 3);
  const row = await query("select priority from waitlist_entries where id = $1", [normal.body.data.id]);
  assert.equal(row[0].priority, "normal");
});

test("AC-08.2 lowering urgent to normal lets the earlier normal entry go first", async () => {
  const first = await joinWaitlist(3, { doctorId: 1 });
  const second = await joinWaitlist(4, { doctorId: 1 });
  await priority(second.body.data.id, "urgent");
  const lowered = await priority(second.body.data.id, "normal");
  assert.equal(lowered.body.data.priority, "normal");
  const slot = await createSlot({ startTime: "10:00", endTime: "10:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 2);
  const offer = await query("select patient_id from waitlist_offers where status = 'open'");
  assert.equal(offer[0].patient_id, first.body.data.patientId);
});

test("AC-08.1 urgent beats high, and high beats a normal entry that waited longer", async () => {
  const normal = await joinWaitlist(5, { doctorId: 1 });
  const high = await joinWaitlist(4, { doctorId: 1 });
  const urgent = await joinWaitlist(3, { doctorId: 1 });
  assert.equal((await priority(urgent.body.data.id, "urgent")).body.data.priority, "urgent");
  assert.equal((await priority(high.body.data.id, "high")).body.data.priority, "high");
  const firstSlot = await createSlot({ date: "2099-07-02", startTime: "09:00", endTime: "09:30" });
  const firstId = await bookAndCancel(firstSlot.id);
  const first = await activate(firstId, 2);
  assert.equal(first.body.data.offer.patientId, urgent.body.data.patientId);

  assert.equal((await priority(urgent.body.data.id, "normal")).body.data.priority, "normal");
  const secondSlot = await createSlot({ date: "2099-07-03", startTime: "09:00", endTime: "09:30" });
  const secondId = await bookAndCancel(secondSlot.id, 6);
  const second = await activate(secondId, 2);
  assert.equal(second.body.data.offer.patientId, high.body.data.patientId);
  assert.notEqual(second.body.data.offer.patientId, normal.body.data.patientId);
});

test("AC-08.3 a patient cannot set urgent", async () => {
  const created = await joinWaitlist(1, { doctorId: 1 });
  const denied = await priority(created.body.data.id, "urgent", 1);
  assert.equal(denied.response.status, 403);
  assert.equal(denied.body.error, "Không đủ quyền");
  const row = await query("select priority from waitlist_entries where id = $1", [created.body.data.id]);
  assert.equal(row[0].priority, "normal");
});

test("invalid priority and a removed entry are rejected", async () => {
  const created = await joinWaitlist(1, { doctorId: 2 });
  const bad = await priority(created.body.data.id, "later");
  assert.equal(bad.response.status, 400);
  assert.equal(bad.body.error, "Mức ưu tiên không hợp lệ");
  const missing = await priority(created.body.data.id, undefined);
  assert.equal(missing.response.status, 400);
  await request(`/api/waitlist-entries/${created.body.data.id}/remove`, {
    method: "POST",
    headers: headers(2),
    body: "{}",
  });
  const removed = await priority(created.body.data.id, "high");
  assert.equal(removed.response.status, 409);
  assert.equal(removed.body.error, "Dòng chờ không còn");
});
