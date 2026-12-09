const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate } =
  createSession();

test("AC-10.5 an expired offer invites the next person inside the request", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await query("update waitlist_offers set expires_at = now() - interval '1 minute' where id = $1", [offer.id]);
  const staff = await request("/api/waitlist", { headers: headers(2) });
  const expired = staff.body.data.offers.find((item) => item.id === offer.id);
  assert.equal(expired.status, "expired");
  const next = staff.body.data.offers.find((item) => item.status === "open");
  assert.equal(next.patientId, 3);
  const mine = await request("/api/my-waitlist", { headers: headers(3) });
  assert.ok(mine.body.data.messages.some((item) => item.kind === "expired"));
  const entry = await query("select status from waitlist_entries where patient_id = 2 and doctor_id = 1");
  assert.equal(entry[0].status, "active");
});

test("AC-10.6 decline in time invites the next person in the same request", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const slot = await createSlot({ startTime: "11:00", endTime: "11:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  const declined = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  assert.equal(declined.response.status, 200);
  assert.equal(declined.body.data.offer.patientId, 2);
  const next = await request("/api/my-waitlist", { headers: headers(4) });
  assert.equal(next.body.data.offers[0].status, "open");
  assert.equal(next.body.data.offers[0].patientId, 3);
});

test("a late decline expires the offer instead of recording a decline", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ startTime: "12:00", endTime: "12:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await query("update waitlist_offers set expires_at = now() - interval '1 minute' where id = $1", [offer.id]);
  const late = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  assert.equal(late.response.status, 409);
  assert.equal(late.body.error, "Đề xuất đã kết thúc");
  const row = await query("select status from waitlist_offers where id = $1", [offer.id]);
  assert.equal(row[0].status, "expired");
});
