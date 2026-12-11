const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, joinWaitlist } = createSession();

test("AC-06.1 and AC-06.2 staff records one target and keeps normal priority", async () => {
  const created = await joinWaitlist(2, { patientId: 3, doctorId: 1, priority: "urgent" });
  assert.equal(created.response.status, 201);
  assert.equal(created.body.data.patientId, 3);
  assert.equal(created.body.data.priority, "normal");
  assert.equal(created.body.data.doctorId, 1);

  const spec = await joinWaitlist(2, { patientId: 3, specializationId: 2, priority: "high" });
  assert.equal(spec.response.status, 201);
  assert.equal(spec.body.data.specializationId, 2);
  assert.equal(spec.body.data.priority, "normal");
});

test("AC-06.3 staff rejects missing patient, missing target, both targets, and unknown ids", async () => {
  const patient = await joinWaitlist(2, { doctorId: 1 });
  assert.equal(patient.response.status, 400);
  assert.equal(patient.body.error, "Thiếu bệnh nhân");

  const target = await joinWaitlist(2, { patientId: 1 });
  assert.equal(target.response.status, 400);
  assert.equal(target.body.error, "Thiếu đích");

  const both = await joinWaitlist(2, { patientId: 1, doctorId: 1, specializationId: 1 });
  assert.equal(both.response.status, 400);

  const missingPatient = await joinWaitlist(2, { patientId: 999, doctorId: 1 });
  assert.equal(missingPatient.response.status, 404);
  assert.equal(missingPatient.body.error, "Không tìm thấy bệnh nhân");

  const rows = await query("select count(*)::int as n from waitlist_entries");
  assert.equal(rows[0].n, 0);
});

test("AC-06.4 staff cannot duplicate an active target", async () => {
  const first = await joinWaitlist(2, { patientId: 1, specializationId: 3 });
  const second = await joinWaitlist(2, { patientId: 1, specializationId: 3 });
  assert.equal(second.response.status, 409);
  assert.equal(second.body.error, "Đã có dòng chờ cho đích này");
  const mine = await request("/api/my-waitlist", { headers: headers(1) });
  assert.equal(mine.body.data.entries[0].recordedAt, first.body.data.recordedAt);
});

test("AC-06.5 a patient cannot use the staff path to write for another patient", async () => {
  const denied = await request("/api/waitlist-entries", {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ patientId: 1, doctorId: 1 }),
  });
  assert.equal(denied.response.status, 403);
  assert.equal(denied.body.error, "Không đủ quyền");
});
