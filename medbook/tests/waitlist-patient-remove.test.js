const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate } =
  createSession();

test("AC-02.1 patient removes only their own entry", async () => {
  const own = await joinWaitlist(1, { doctorId: 1 });
  const other = await joinWaitlist(3, { doctorId: 1 });
  const removed = await request(`/api/waitlist-entries/${own.body.data.id}/remove`, {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  assert.equal(removed.response.status, 200);
  assert.equal(removed.body.data.status, "removed");
  const remaining = await query("select id, status, recorded_at from waitlist_entries where id = $1", [
    other.body.data.id,
  ]);
  assert.equal(remaining[0].status, "active");
});

test("AC-02.2 another target of the same patient stays", async () => {
  const doctor = await joinWaitlist(1, { doctorId: 1 });
  const spec = await joinWaitlist(1, { specializationId: 2 });
  await request(`/api/waitlist-entries/${doctor.body.data.id}/remove`, {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  const rows = await query("select id, status from waitlist_entries where id = $1", [spec.body.data.id]);
  assert.equal(rows[0].status, "active");
});

test("AC-02.3 patient cannot remove someone else's entry", async () => {
  const other = await joinWaitlist(3, { doctorId: 1 });
  const denied = await request(`/api/waitlist-entries/${other.body.data.id}/remove`, {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  assert.equal(denied.response.status, 403);
  assert.equal(denied.body.error, "Không đủ quyền");
  const rows = await query("select status from waitlist_entries where id = $1", [other.body.data.id]);
  assert.equal(rows[0].status, "active");
});

test("removing an entry closes its open offer as entry_removed and is not a decline", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(4, { doctorId: 1 });
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const staff = await request("/api/waitlist", { headers: headers(2) });
  const open = staff.body.data.offers.find((offer) => offer.status === "open");
  const entryId = (
    await query("select entry_id from waitlist_offers where id = $1", [open.id])
  )[0].entry_id;
  const removed = await request(`/api/waitlist-entries/${entryId}/remove`, {
    method: "POST",
    headers: headers(3),
    body: "{}",
  });
  assert.equal(removed.response.status, 200);
  const offer = (await query("select status, closed_reason from waitlist_offers where id = $1", [open.id]))[0];
  assert.equal(offer.status, "closed");
  assert.equal(offer.closed_reason, "entry_removed");
  const next = await request("/api/my-waitlist", { headers: headers(4) });
  assert.equal(next.body.data.offers.filter((item) => item.status === "open").length, 1);
  const appointments = await query(
    "select count(*)::int as n from appointments where slot_id = $1 and status in ('booked', 'confirmed')",
    [slot.id],
  );
  assert.equal(appointments[0].n, 0);
});

test("a removed entry does not run selection again", async () => {
  const created = await joinWaitlist(1, { doctorId: 1 });
  await request(`/api/waitlist-entries/${created.body.data.id}/remove`, {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  const again = await request(`/api/waitlist-entries/${created.body.data.id}/remove`, {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  assert.equal(again.response.status, 409);
  assert.equal(again.body.error, "Dòng chờ không còn");
  const offers = await query("select count(*)::int as n from waitlist_offers");
  assert.equal(offers[0].n, 0);
});
