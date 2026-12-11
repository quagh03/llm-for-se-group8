const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate } =
  createSession();

test("AC-05.1 decline keeps the entry and invites the next person", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  const declined = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  assert.equal(declined.response.status, 200);
  assert.equal(declined.body.data.offer.status, "declined");
  assert.equal(declined.body.data.appointment, undefined);
  const entry = await query("select status from waitlist_entries where patient_id = 2 and doctor_id = 1");
  assert.equal(entry[0].status, "active");
  const next = await request("/api/my-waitlist", { headers: headers(4) });
  assert.equal(next.body.data.offers.filter((item) => item.status === "open").length, 1);
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.equal(staff.body.data.offers.filter((item) => item.status === "open")[0].patientId, 3);
  const appointments = await query(
    "select count(*)::int as n from appointments where slot_id = $1 and status in ('booked', 'confirmed')",
    [slot.id],
  );
  assert.equal(appointments[0].n, 0);
});

test("AC-05.2 decline at the stored expiry stays a decline", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ startTime: "10:00", endTime: "10:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await query("update waitlist_offers set expires_at = now() + interval '2 seconds' where id = $1", [offer.id]);
  const declined = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  assert.equal(declined.response.status, 200);
  assert.equal(declined.body.data.offer.status, "declined");
});

test("AC-05.3 declining a finished offer changes nothing", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ startTime: "11:00", endTime: "11:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  const again = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  assert.equal(again.response.status, 409);
  assert.equal(again.body.error, "Đề xuất đã kết thúc");
});

test("AC-05.4 and under 30 minutes does not invite the next person", async () => {
  await query("update slots set date = '2098-01-01' where doctor_id = 6");
  const soon = new Date(Date.now() + 10 * 60 * 1000);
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
  const date = `${pick("year")}-${pick("month")}-${pick("day")}`;
  const startTime = `${pick("hour")}:${pick("minute")}`;
  const endDate = new Date(soon.getTime() + 30 * 60 * 1000);
  const endParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(endDate);
  const endPick = (type) => endParts.find((part) => part.type === type).value;
  const slot = await createSlot({
    doctorId: 6,
    date,
    startTime,
    endTime: `${endPick("hour")}:${endPick("minute")}`,
  });
  await joinWaitlist(3, { doctorId: 6 });
  await joinWaitlist(4, { doctorId: 6 });
  await query(
    `insert into waitlist_offers (
       source_appointment_id, patient_id, entry_id, slot_id, doctor_id, specialization_id,
       date, start_time, end_time, type, expires_at, status
     )
     select $1, 2, id, $2, 6, 5, $3, $4, $5, 'in_person', now() + interval '5 minutes', 'open'
     from waitlist_entries where patient_id = 2 and doctor_id = 6`,
    [1, slot.id, date, startTime, `${endPick("hour")}:${endPick("minute")}`],
  );
  const offer = (await query("select id from waitlist_offers where status = 'open'"))[0];
  const declined = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  assert.equal(declined.response.status, 200);
  const next = await request("/api/my-waitlist", { headers: headers(4) });
  assert.equal(next.body.data.offers.filter((item) => item.status === "open").length, 0);
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.ok(staff.body.data.messages.some((item) => item.kind === "under_30"));
});
