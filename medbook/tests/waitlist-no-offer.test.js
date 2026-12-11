const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate, readSource } =
  createSession();

function wallClock(instant) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(instant);
  const pick = (type) => parts.find((part) => part.type === type).value;
  const startTime = `${pick("hour")}:${pick("minute")}`;
  const startMinutes = Number(pick("hour")) * 60 + Number(pick("minute"));
  const endMinutes = Math.min(startMinutes + 30, 23 * 60 + 59);
  const endClock = `${String(Math.floor(endMinutes / 60)).padStart(2, "0")}:${String(endMinutes % 60).padStart(2, "0")}`;
  return {
    date: `${pick("year")}-${pick("month")}-${pick("day")}`,
    startTime,
    endTime: endClock === startTime ? "23:59" : endClock,
  };
}

function slotAtLeast(leadMs) {
  const earliest = Date.now() + leadMs;
  return wallClock(new Date(Math.ceil(earliest / 60000) * 60000));
}

function slotAtMost(leadMs) {
  const latest = Date.now() + leadMs;
  return wallClock(new Date(Math.floor(latest / 60000) * 60000));
}

test("AC-10.7 past start and under 30 minutes do not create an offer", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const past = await createSlot({ date: "2020-01-01", startTime: "09:00", endTime: "09:30" });
  const pastId = await bookAndCancel(past.id);
  const pastResult = await activate(pastId, 2);
  assert.equal(pastResult.response.status, 200);
  assert.equal(pastResult.body.data.offer, null);
  assert.equal(pastResult.body.data.message.kind, "past_start");
  const pastSlot = await query("select status from slots where id = $1", [past.id]);
  assert.equal(pastSlot[0].status, "available");

  await query("update slots set date = '2098-01-01' where doctor_id = 6");
  const soon = new Date(Date.now() + 8 * 60 * 1000);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(soon);
  const pick = (type) => parts.find((part) => part.type === type).value;
  const near = await createSlot({
    doctorId: 6,
    date: `${pick("year")}-${pick("month")}-${pick("day")}`,
    startTime: `${pick("hour")}:${pick("minute")}`,
    endTime: "23:59",
  });
  const nearId = await bookAndCancel(near.id);
  const nearResult = await activate(nearId, 2);
  assert.equal(nearResult.body.data.message.kind, "under_30");
  assert.equal(nearResult.body.data.offer, null);
});

test("AC-10.7 a slot at least 30 minutes out is offered and one under 30 minutes is not", async () => {
  await query("update slots set date = '2098-01-01' where doctor_id = 6");
  await joinWaitlist(4, { doctorId: 6 });
  const enough = slotAtLeast(32 * 60 * 1000);
  const enoughSlot = await createSlot({ doctorId: 6, ...enough });
  const enoughId = await bookAndCancel(enoughSlot.id);
  const enoughResult = await activate(enoughId, 2);
  assert.equal(enoughResult.response.status, 201, JSON.stringify(enoughResult.body));
  assert.equal(enoughResult.body.data.offer.patientId, 3);

  const short = slotAtMost(20 * 60 * 1000);
  const shortSlot = await createSlot({ doctorId: 6, ...short });
  const shortId = await bookAndCancel(shortSlot.id, 5);
  const shortResult = await activate(shortId, 2);
  assert.equal(shortResult.body.data.offer, null);
  assert.equal(shortResult.body.data.message.kind, "under_30");
});

test("AC-10.8 a failed cancel does not activate", async () => {
  const missing = await request("/api/appointments/999/cancel", {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  assert.equal(missing.response.status, 404);
  const forbidden = await request("/api/appointments/1/cancel", {
    method: "POST",
    headers: headers(3),
    body: "{}",
  });
  assert.equal(forbidden.response.status, 403);
  const twice = await request("/api/appointments/1/cancel", {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  assert.equal(twice.response.status, 200);
  const again = await request("/api/appointments/1/cancel", {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  assert.equal(again.response.status, 409);
  const offers = await query("select count(*)::int as n from waitlist_offers");
  assert.equal(offers[0].n, 0);
  const patient = readSource("public", "js", "views", "patient.js");
  const staff = readSource("public", "js", "views", "staff.js");
  for (const source of [patient, staff]) {
    const start = source.indexOf("await api(`/api/appointments/${id}/cancel`");
    assert.ok(start >= 0);
    assert.ok(source.indexOf("const activate = async", start) > start);
  }
});

test("AC-10.9 creating or unblocking a slot does not create an offer", async () => {
  await joinWaitlist(3, { doctorId: 2 });
  const slot = await createSlot({ doctorId: 2, date: "2099-08-01" });
  await request(`/api/slots/${slot.id}`, {
    method: "PUT",
    headers: headers(2),
    body: JSON.stringify({ status: "booked" }),
  });
  await request(`/api/slots/${slot.id}`, {
    method: "PUT",
    headers: headers(2),
    body: JSON.stringify({ status: "available" }),
  });
  const offers = await query("select count(*)::int as n from waitlist_offers");
  assert.equal(offers[0].n, 0);
});

test("AC-10.10 an invalid type is not stored on appointments", async () => {
  const before = await query("select count(*)::int as n from waitlist_offers");
  let rejected = false;
  try {
    await query("update appointments set type = 'sms' where id = 1");
  } catch (error) {
    rejected = error.code === "23514";
  }
  assert.equal(rejected, true);
  const after = await query("select count(*)::int as n from waitlist_offers");
  assert.equal(after[0].n, before[0].n);
});

test("AC-10.10 activation refuses a cancelled appointment whose type is neither form", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ date: "2099-09-04", startTime: "09:00", endTime: "09:30" });
  const appointmentId = await bookAndCancel(slot.id);
  const constraints = await query(
    `select conname from pg_constraint
     where conrelid = 'appointments'::regclass
       and pg_get_constraintdef(oid) ilike '%online%'`,
  );
  const name = constraints[0].conname;
  await query(`alter table appointments drop constraint ${name}`);
  try {
    await query("update appointments set type = 'sms' where id = $1", [appointmentId]);
    const result = await activate(appointmentId, 2);
    assert.equal(result.body.data.offer, null);
    assert.equal(result.body.data.message.kind, "invalid_type");
    const offers = await query("select count(*)::int as n from waitlist_offers");
    assert.equal(offers[0].n, 0);
    const patientMessages = await query(
      "select count(*)::int as n from waitlist_messages where audience = 'patient' and source_appointment_id = $1",
      [appointmentId],
    );
    assert.equal(patientMessages[0].n, 0);
  } finally {
    await query("update appointments set type = 'in_person' where id = $1", [appointmentId]);
    await query(
      `alter table appointments add constraint ${name} check (type in ('in_person', 'online'))`,
    );
  }
});

test("AC-10.11 reversed hours do not offer, and touching endpoints are allowed", async () => {
  await joinWaitlist(3, { doctorId: 3 });
  const reversed = await createSlot({
    doctorId: 3,
    date: "2099-09-01",
    startTime: "10:00",
    endTime: "09:00",
  });
  const reversedId = await bookAndCancel(reversed.id);
  const bad = await activate(reversedId, 2);
  assert.equal(bad.body.data.message.kind, "invalid_slot");
  const entries = await query("select count(*)::int as n from waitlist_entries where status = 'active'");
  assert.equal(entries[0].n, 1);

  await joinWaitlist(4, { doctorId: 4 });
  await createSlot({ doctorId: 4, date: "2099-09-02", startTime: "08:00", endTime: "08:30" });
  const touching = await createSlot({
    doctorId: 4,
    date: "2099-09-02",
    startTime: "08:30",
    endTime: "09:00",
  });
  const touchingId = await bookAndCancel(touching.id);
  const ok = await activate(touchingId, 2);
  assert.equal(ok.response.status, 201);
  assert.equal(ok.body.data.offer.patientId, 3);
});

test("AC-10.11 a real overlap with another slot of the same doctor is not offered", async () => {
  await joinWaitlist(3, { doctorId: 3 });
  await createSlot({ doctorId: 3, date: "2099-09-05", startTime: "08:00", endTime: "09:00" });
  const overlapped = await createSlot({
    doctorId: 3,
    date: "2099-09-05",
    startTime: "08:30",
    endTime: "09:30",
  });
  const appointmentId = await bookAndCancel(overlapped.id);
  const result = await activate(appointmentId, 2);
  assert.equal(result.body.data.offer, null);
  assert.equal(result.body.data.message.kind, "invalid_slot");
  const offers = await query("select count(*)::int as n from waitlist_offers where slot_id = $1", [
    overlapped.id,
  ]);
  assert.equal(offers[0].n, 0);
  const entries = await query("select status from waitlist_entries where patient_id = 2 and doctor_id = 3");
  assert.equal(entries[0].status, "active");
});

test("AC-10.13 a slot that is not available is invalid_target", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ date: "2099-09-03" });
  const appointmentId = await bookAndCancel(slot.id);
  await query("update slots set status = 'booked' where id = $1", [slot.id]);
  const result = await activate(appointmentId, 2);
  assert.equal(result.body.data.offer, null);
  assert.equal(result.body.data.message.kind, "invalid_target");
});
