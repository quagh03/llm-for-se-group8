const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, joinWaitlist } = createSession();

test("AC-01.1 patient records one doctor and priority stays normal", async () => {
  const created = await joinWaitlist(1, { doctorId: 1, priority: "urgent" });
  assert.equal(created.response.status, 201);
  assert.equal(created.body.data.patientId, 1);
  assert.equal(created.body.data.doctorId, 1);
  assert.equal(created.body.data.doctorName, "BS. Phạm Mạnh Hùng");
  assert.equal(created.body.data.specializationId, null);
  assert.equal(created.body.data.specializationName, null);
  assert.equal(created.body.data.priority, "normal");
  assert.equal(created.body.data.status, "active");
  assert.match(created.body.data.recordedAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+07:00$/);
  assert.equal(JSON.stringify(created.body).includes("0901"), false);
});

test("AC-01.2 patient records one specialization", async () => {
  const created = await joinWaitlist(1, { specializationId: 2 });
  assert.equal(created.response.status, 201);
  assert.equal(created.body.data.specializationId, 2);
  assert.equal(created.body.data.specializationName, "Da liễu");
  assert.equal(created.body.data.doctorId, null);
  assert.equal(created.body.data.doctorName, null);
  assert.equal(created.body.data.priority, "normal");
});

test("AC-01.3 a removed entry does not block a new one", async () => {
  const first = await joinWaitlist(1, { doctorId: 1 });
  await request(`/api/waitlist-entries/${first.body.data.id}/remove`, {
    method: "POST",
    headers: headers(1),
    body: "{}",
  });
  const second = await joinWaitlist(1, { doctorId: 1 });
  assert.equal(second.response.status, 201);
  assert.notEqual(second.body.data.id, first.body.data.id);
  const rows = await query(
    "select id, status from waitlist_entries where patient_id = 1 and doctor_id = 1 order by id",
  );
  assert.deepEqual(
    rows.map((row) => row.status),
    ["removed", "active"],
  );
});

test("AC-01.4 missing target, both targets, and unknown target create nothing", async () => {
  const missing = await joinWaitlist(1, {});
  assert.equal(missing.response.status, 400);
  assert.equal(missing.body.error, "Thiếu đích");

  const both = await joinWaitlist(1, { doctorId: 1, specializationId: 1 });
  assert.equal(both.response.status, 400);
  assert.equal(both.body.error, "Không ghi cả bác sĩ và chuyên khoa");

  const doctor = await joinWaitlist(1, { doctorId: 999 });
  assert.equal(doctor.response.status, 404);
  assert.equal(doctor.body.error, "Không tìm thấy bác sĩ");

  const spec = await joinWaitlist(1, { specializationId: 999 });
  assert.equal(spec.response.status, 404);
  assert.equal(spec.body.error, "Không tìm thấy chuyên khoa");

  const rows = await query("select count(*)::int as n from waitlist_entries");
  assert.equal(rows[0].n, 0);
});

test("AC-01.5 a second active entry keeps the original recorded time", async () => {
  const first = await joinWaitlist(1, { doctorId: 1 });
  const second = await joinWaitlist(1, { doctorId: 1 });
  assert.equal(second.response.status, 409);
  assert.equal(second.body.error, "Đã có dòng chờ cho đích này");
  const rows = await query(
    "select recorded_at from waitlist_entries where patient_id = 1 and doctor_id = 1 and status = 'active'",
  );
  assert.equal(rows.length, 1);
  const again = await joinWaitlist(1, { doctorId: 1 });
  assert.equal(again.response.status, 409);
  const mine = await request("/api/my-waitlist", { headers: headers(1) });
  assert.equal(mine.body.data.entries[0].recordedAt, first.body.data.recordedAt);
});

test("AC-01.5 two concurrent entries leave one active row", async () => {
  const send = () => joinWaitlist(1, { doctorId: 4 });
  const results = await Promise.all([send(), send()]);
  const statuses = results.map((item) => item.response.status).sort();
  assert.deepEqual(statuses, [201, 409]);
  const rows = await query(
    "select count(*)::int as n from waitlist_entries where patient_id = 1 and doctor_id = 4 and status = 'active'",
  );
  assert.equal(rows[0].n, 1);
});

test("AC-01.6 a patient cannot record for someone else", async () => {
  const denied = await joinWaitlist(1, { patientId: 2, doctorId: 1 });
  assert.equal(denied.response.status, 403);
  assert.equal(denied.body.error, "Không đủ quyền");
  const rows = await query("select count(*)::int as n from waitlist_entries");
  assert.equal(rows[0].n, 0);
});

test("AC-03.4 and AC-06.5 missing demo user is 401", async () => {
  const { response, body } = await request("/api/waitlist-entries", {
    method: "POST",
    body: JSON.stringify({ doctorId: 1 }),
  });
  assert.equal(response.status, 401);
  assert.match(body.error, /Thiếu tài khoản demo/);
});
