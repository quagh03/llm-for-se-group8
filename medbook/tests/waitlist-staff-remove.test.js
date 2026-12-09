const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, joinWaitlist } = createSession();

test("AC-07.1 staff removes an entry the patient created", async () => {
  const created = await joinWaitlist(1, { doctorId: 1 });
  const other = await joinWaitlist(1, { specializationId: 4 });
  const removed = await request(`/api/waitlist-entries/${created.body.data.id}/remove`, {
    method: "POST",
    headers: headers(2),
    body: "{}",
  });
  assert.equal(removed.response.status, 200);
  assert.equal(removed.body.data.status, "removed");
  const kept = await query("select status from waitlist_entries where id = $1", [other.body.data.id]);
  assert.equal(kept[0].status, "active");
});

test("AC-07.2 staff can remove any patient entry", async () => {
  const created = await joinWaitlist(4, { specializationId: 1 });
  const removed = await request(`/api/waitlist-entries/${created.body.data.id}/remove`, {
    method: "POST",
    headers: headers(7),
    body: "{}",
  });
  assert.equal(removed.response.status, 200);
  assert.equal(removed.body.data.patientId, 3);
});

test("AC-07.3 a patient cannot remove on behalf of staff", async () => {
  const created = await joinWaitlist(2, { patientId: 4, doctorId: 2 });
  const denied = await request(`/api/waitlist-entries/${created.body.data.id}/remove`, {
    method: "POST",
    headers: headers(6),
    body: "{}",
  });
  assert.equal(denied.response.status, 403);
  const row = await query("select status from waitlist_entries where id = $1", [created.body.data.id]);
  assert.equal(row[0].status, "active");
});

test("unknown and non-numeric entry ids are not found", async () => {
  const missing = await request("/api/waitlist-entries/999/remove", {
    method: "POST",
    headers: headers(2),
    body: "{}",
  });
  assert.equal(missing.response.status, 404);
  const text = await request("/api/waitlist-entries/abc/remove", {
    method: "POST",
    headers: headers(2),
    body: "{}",
  });
  assert.equal(text.response.status, 404);
  assert.equal(text.body.error, "Không tìm thấy dòng chờ");
});
