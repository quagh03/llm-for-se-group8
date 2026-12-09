const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate } =
  createSession();

async function openOffer() {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(1, { specializationId: 2 });
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id, 4, "in_person");
  await activate(appointmentId, 4);
  const mine = await request("/api/my-waitlist", { headers: headers(3) });
  return { slot, offer: mine.body.data.offers.find((item) => item.status === "open") };
}

test("AC-04.1 accept books the slot, keeps the type, and removes only the matching entry", async () => {
  const { slot, offer } = await openOffer();
  const accepted = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "chấp nhận" }),
  });
  assert.equal(accepted.response.status, 200);
  assert.equal(accepted.body.data.offer.status, "accepted");
  assert.equal(accepted.body.data.appointment.status, "booked");
  assert.equal(accepted.body.data.appointment.type, "in_person");
  assert.equal(accepted.body.data.appointment.slotId, slot.id);
  assert.equal(accepted.body.data.appointment.patientPhone, undefined);
  const slotRow = await query("select status from slots where id = $1", [slot.id]);
  assert.equal(slotRow[0].status, "booked");
  const entries = await query("select patient_id, status, specialization_id from waitlist_entries order by id");
  assert.equal(entries.find((row) => row.patient_id === 2).status, "removed");
  assert.equal(entries.find((row) => row.specialization_id === 2).status, "active");
  const mine = await request("/api/my-waitlist", { headers: headers(3) });
  assert.ok(mine.body.data.messages.some((item) => item.kind === "accepted"));
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.ok(staff.body.data.messages.some((item) => item.kind === "accepted"));
});

test("AC-04.2 online at the stored expiry is still acceptance", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ startTime: "15:00", endTime: "15:30" });
  const appointmentId = await bookAndCancel(slot.id, 1, "online");
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await query("update waitlist_offers set expires_at = now() + interval '2 seconds' where id = $1", [offer.id]);
  const accepted = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "chấp nhận" }),
  });
  assert.equal(accepted.response.status, 200);
  assert.equal(accepted.body.data.appointment.type, "online");
});

test("AC-04.3 an already expired offer is not accepted and does not move the next person", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const slot = await createSlot({ date: "2099-06-02", startTime: "09:00", endTime: "09:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const first = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await query("update waitlist_offers set status = 'expired' where id = $1", [first.id]);
  const late = await request(`/api/waitlist-offers/${first.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "chấp nhận" }),
  });
  assert.equal(late.response.status, 409);
  assert.equal(late.body.error, "Đã hết hạn");
  const next = await request("/api/my-waitlist", { headers: headers(4) });
  assert.equal(next.body.data.offers.length, 0);
});

test("AC-04.4 overlap closes the offer and can invite the next person", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const slot = await createSlot({ date: "2099-06-03", startTime: "09:15", endTime: "09:45" });
  const appointmentId = await bookAndCancel(slot.id, 1);
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  assert.equal(offer.patientId, 2);
  const blocking = await createSlot({
    doctorId: 2,
    date: "2099-06-03",
    startTime: "09:00",
    endTime: "09:30",
  });
  const booked = await request("/api/appointments", {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ slotId: blocking.id, type: "in_person" }),
  });
  assert.equal(booked.response.status, 201);
  const denied = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "chấp nhận" }),
  });
  assert.equal(denied.response.status, 409);
  assert.equal(denied.body.error, "Không nhận chấp nhận");
  const closed = await query("select status, closed_reason from waitlist_offers where id = $1", [offer.id]);
  assert.equal(closed[0].status, "closed");
  assert.equal(closed[0].closed_reason, "overlap");
  const next = await request("/api/my-waitlist", { headers: headers(4) });
  assert.equal(next.body.data.offers.filter((item) => item.status === "open").length, 1);
});

test("AC-04.6 a bad choice does not accept or decline", async () => {
  const { offer } = await openOffer();
  const bad = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "để sau" }),
  });
  assert.equal(bad.response.status, 400);
  assert.equal(bad.body.error, "Phản hồi không hợp lệ");
  const row = await query("select status from waitlist_offers where id = $1", [offer.id]);
  assert.equal(row[0].status, "open");
});

test("AC-04.7 a booked slot closes the offer as not valid", async () => {
  const { slot, offer } = await openOffer();
  await query("update slots set status = 'booked' where id = $1", [slot.id]);
  const denied = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "chấp nhận" }),
  });
  assert.equal(denied.response.status, 409);
  assert.equal(denied.body.error, "Không còn hiệu lực");
  const row = await query("select status, closed_reason from waitlist_offers where id = $1", [offer.id]);
  assert.equal(row[0].closed_reason, "not_valid");
});

test("AC-04.8 an active appointment on the same slot does not create a second one", async () => {
  const { slot, offer } = await openOffer();
  await query(
    `insert into appointments (patient_id, slot_id, status, type) values (2, $1, 'booked', 'in_person')`,
    [slot.id],
  );
  const denied = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "chấp nhận" }),
  });
  assert.equal(denied.response.status, 409);
  assert.equal(denied.body.error, "Không nhận chấp nhận");
  const closed = await query("select closed_reason from waitlist_offers where id = $1", [offer.id]);
  assert.equal(closed[0].closed_reason, "already_on_slot");
  const count = await query(
    "select count(*)::int as n from appointments where slot_id = $1 and status in ('booked', 'confirmed')",
    [slot.id],
  );
  assert.equal(count[0].n, 1);
});

test("AC-04.9 staff cannot answer and a second accept loses", async () => {
  const { offer } = await openOffer();
  const staff = await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(2),
    body: JSON.stringify({ choice: "chấp nhận" }),
  });
  assert.equal(staff.response.status, 403);
  const send = () =>
    request(`/api/waitlist-offers/${offer.id}/respond`, {
      method: "POST",
      headers: headers(3),
      body: JSON.stringify({ choice: "chấp nhận" }),
    });
  const results = await Promise.all([send(), send()]);
  const statuses = results.map((item) => item.response.status).sort();
  assert.deepEqual(statuses, [200, 409]);
  assert.equal(results.find((item) => item.response.status === 409).body.error, "Đề xuất đã kết thúc");
  const appointments = await query(
    "select count(*)::int as n from appointments where slot_id = $1 and status in ('booked', 'confirmed')",
    [offer.slotId],
  );
  assert.equal(appointments[0].n, 1);
});

test("AC-04.5 accept racing a normal booking leaves one appointment", async () => {
  const { slot, offer } = await openOffer();
  const accept = request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "chấp nhận" }),
  });
  const book = request("/api/appointments", {
    method: "POST",
    headers: headers(4),
    body: JSON.stringify({ slotId: slot.id, type: "online" }),
  });
  const results = await Promise.all([accept, book]);
  const appointments = await query(
    "select count(*)::int as n from appointments where slot_id = $1 and status in ('booked', 'confirmed')",
    [slot.id],
  );
  assert.equal(appointments[0].n, 1);
  const offerRow = await query("select status, closed_reason from waitlist_offers where id = $1", [offer.id]);
  const bookedFirst = results[1].response.status === 201;
  if (bookedFirst) {
    assert.equal(results[0].response.status, 409);
    assert.equal(results[0].body.error, "Suất đã có người nhận");
    assert.equal(offerRow[0].status, "closed");
    assert.equal(offerRow[0].closed_reason, "not_valid");
  } else {
    assert.equal(results[0].response.status, 200);
    assert.equal(results[1].response.status, 409);
    assert.equal(offerRow[0].status, "accepted");
  }
});
