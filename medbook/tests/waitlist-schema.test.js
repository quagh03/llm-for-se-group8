const test = require("node:test");
const assert = require("node:assert/strict");
const { pool } = require("../src/db/pool");
const { migrate } = require("../src/db/migrate");
const { seed } = require("../src/db/seed");

async function query(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows;
}

async function expectCode(run, code) {
  await assert.rejects(run, (error) => {
    assert.equal(error.code, code);
    return true;
  });
}

async function insertDoctorEntry(patientId, doctorId, extra = {}) {
  const columns = ["patient_id", "doctor_id"];
  const values = [patientId, doctorId];
  if (Object.prototype.hasOwnProperty.call(extra, "priority")) {
    columns.push("priority");
    values.push(extra.priority);
  }
  if (Object.prototype.hasOwnProperty.call(extra, "status")) {
    columns.push("status");
    values.push(extra.status);
  }
  const placeholders = values.map((_, index) => `$${index + 1}`).join(", ");
  const rows = await query(
    `insert into waitlist_entries (${columns.join(", ")})
     values (${placeholders})
     returning id, status, priority, recorded_at`,
    values
  );
  return rows[0];
}

async function insertSpecializationEntry(patientId, specializationId) {
  const rows = await query(
    `insert into waitlist_entries (patient_id, specialization_id)
     values ($1, $2)
     returning id, status, recorded_at`,
    [patientId, specializationId]
  );
  return rows[0];
}

async function slotFacts(slotId) {
  const rows = await query(
    `select s.date, s.start_time, s.end_time, s.doctor_id, d.specialization_id
     from slots s
     join doctors d on d.id = s.doctor_id
     where s.id = $1`,
    [slotId]
  );
  return rows[0];
}

async function insertOffer({ entryId, patientId, slotId, status, closedReason, type = "in_person" }) {
  const slot = await slotFacts(slotId);
  const columns = [
    "source_appointment_id",
    "patient_id",
    "entry_id",
    "slot_id",
    "doctor_id",
    "specialization_id",
    "date",
    "start_time",
    "end_time",
    "type",
    "expires_at",
  ];
  const values = [
    1,
    patientId,
    entryId,
    slotId,
    slot.doctor_id,
    slot.specialization_id,
    slot.date,
    slot.start_time,
    slot.end_time,
    type,
    new Date(Date.now() + 15 * 60 * 1000),
  ];
  if (status !== undefined) {
    columns.push("status");
    values.push(status);
  }
  if (closedReason !== undefined) {
    columns.push("closed_reason");
    values.push(closedReason);
  }
  const placeholders = values.map((_, index) => `$${index + 1}`).join(", ");
  const rows = await query(
    `insert into waitlist_offers (${columns.join(", ")})
     values (${placeholders})
     returning id, status, closed_reason`,
    values
  );
  return rows[0];
}

test.before(async () => {
  await migrate();
});

test.beforeEach(async () => {
  await seed({ reset: true });
});

test.after(async () => {
  await pool.end();
});

test("four waitlist indexes and the appointment index are present", async () => {
  const rows = await query(
    `select indexname
     from pg_indexes
     where schemaname = 'public' and indexname = any($1::text[])`,
    [[
      "one_active_appointment_per_slot",
      "one_active_waitlist_entry_per_patient_doctor",
      "one_active_waitlist_entry_per_patient_specialization",
      "one_open_offer_per_patient",
      "one_open_offer_per_slot",
    ]]
  );
  assert.equal(rows.length, 5);
});

test("running migrate again keeps a waitlist row and its recorded_at", async () => {
  const created = await insertDoctorEntry(1, 1);
  await migrate();
  const rows = await query(
    `select id, recorded_at, status from waitlist_entries where id = $1`,
    [created.id]
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, "active");
  assert.equal(rows[0].recorded_at.getTime(), created.recorded_at.getTime());
});

test("seed without reset does not insert or delete waitlist rows", async () => {
  const before = await query(
    `select
       (select count(*)::int from waitlist_entries) as entries,
       (select count(*)::int from waitlist_offers) as offers,
       (select count(*)::int from waitlist_messages) as messages`
  );
  assert.deepEqual(before[0], { entries: 0, offers: 0, messages: 0 });

  const created = await insertDoctorEntry(1, 1);
  await seed();
  const after = await query(
    `select id, recorded_at from waitlist_entries where id = $1`,
    [created.id]
  );
  const counts = await query(
    `select
       (select count(*)::int from waitlist_entries) as entries,
       (select count(*)::int from waitlist_offers) as offers,
       (select count(*)::int from waitlist_messages) as messages`
  );
  assert.equal(after.length, 1);
  assert.equal(after[0].recorded_at.getTime(), created.recorded_at.getTime());
  assert.deepEqual(counts[0], { entries: 1, offers: 0, messages: 0 });
});

test("reset still completes when a waitlist row exists and then clears it", async () => {
  await insertDoctorEntry(1, 1);
  await seed({ reset: true });
  const rows = await query(`select count(*)::int as n from waitlist_entries`);
  assert.equal(rows[0].n, 0);
});

test("a doctor entry defaults to active and stores a null or unlisted priority", async () => {
  const missing = await insertDoctorEntry(1, 1);
  assert.equal(missing.status, "active");
  assert.equal(missing.priority, null);
  assert.ok(missing.recorded_at instanceof Date);

  const custom = await insertDoctorEntry(2, 1, { priority: "later" });
  assert.equal(custom.priority, "later");
  assert.equal(custom.status, "active");
});

test("one patient can wait for two doctors and for one specialization", async () => {
  await insertDoctorEntry(1, 1);
  await insertDoctorEntry(1, 2);
  await insertSpecializationEntry(1, 3);
  const rows = await query(
    `select count(*)::int as n from waitlist_entries where patient_id = $1 and status = 'active'`,
    [1]
  );
  assert.equal(rows[0].n, 3);
});

test("an entry with both targets or with neither target is rejected", async () => {
  await expectCode(
    () => query(
      `insert into waitlist_entries (patient_id, doctor_id, specialization_id)
       values ($1, $2, $3)`,
      [1, 1, 1]
    ),
    "23514"
  );
  await expectCode(
    () => query(
      `insert into waitlist_entries (patient_id) values ($1)`,
      [1]
    ),
    "23514"
  );
  const rows = await query(`select count(*)::int as n from waitlist_entries`);
  assert.equal(rows[0].n, 0);
});

test("a second active entry for the same patient and doctor is rejected", async () => {
  const first = await insertDoctorEntry(1, 1, { priority: "normal" });
  await expectCode(() => insertDoctorEntry(1, 1), "23505");
  const rows = await query(
    `select id, priority, recorded_at, status from waitlist_entries where patient_id = $1 and doctor_id = $2`,
    [1, 1]
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, first.id);
  assert.equal(rows[0].priority, "normal");
  assert.equal(rows[0].status, "active");
  assert.equal(rows[0].recorded_at.getTime(), first.recorded_at.getTime());
});

test("a removed doctor entry does not block a new active entry", async () => {
  const removed = await insertDoctorEntry(1, 1);
  await query(`update waitlist_entries set status = 'removed' where id = $1`, [removed.id]);
  const created = await insertDoctorEntry(1, 1);
  assert.equal(created.status, "active");
  assert.notEqual(created.id, removed.id);
});

test("a second active entry for the same patient and specialization is rejected", async () => {
  const first = await insertSpecializationEntry(1, 2);
  await expectCode(() => insertSpecializationEntry(1, 2), "23505");
  const rows = await query(
    `select id, recorded_at from waitlist_entries where patient_id = $1 and specialization_id = $2`,
    [1, 2]
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, first.id);
  assert.equal(rows[0].recorded_at.getTime(), first.recorded_at.getTime());
});

test("a removed specialization entry does not block a new active entry", async () => {
  const removed = await insertSpecializationEntry(1, 2);
  await query(`update waitlist_entries set status = 'removed' where id = $1`, [removed.id]);
  const created = await insertSpecializationEntry(1, 2);
  assert.equal(created.status, "active");
  assert.notEqual(created.id, removed.id);
});

test("a second open offer for the same patient is rejected", async () => {
  const entry = await insertDoctorEntry(1, 1);
  const first = await insertOffer({ entryId: entry.id, patientId: 1, slotId: 1 });
  assert.equal(first.status, "open");
  assert.equal(first.closed_reason, null);
  await expectCode(
    () => insertOffer({ entryId: entry.id, patientId: 1, slotId: 3 }),
    "23505"
  );
  const rows = await query(
    `select id, status from waitlist_offers where patient_id = $1`,
    [1]
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, first.id);
  assert.equal(rows[0].status, "open");
});

test("a second open offer for the same slot is rejected", async () => {
  const firstEntry = await insertDoctorEntry(1, 1);
  const secondEntry = await insertDoctorEntry(2, 1);
  const first = await insertOffer({ entryId: firstEntry.id, patientId: 1, slotId: 1 });
  await expectCode(
    () => insertOffer({ entryId: secondEntry.id, patientId: 2, slotId: 1 }),
    "23505"
  );
  const rows = await query(`select id, status from waitlist_offers where slot_id = $1`, [1]);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, first.id);
  assert.equal(rows[0].status, "open");
});

test("an offer that is no longer open does not occupy the unique indexes", async () => {
  const entry = await insertDoctorEntry(1, 1);
  const other = await insertDoctorEntry(2, 1);
  const first = await insertOffer({ entryId: entry.id, patientId: 1, slotId: 1 });
  await query(`update waitlist_offers set status = 'declined' where id = $1`, [first.id]);
  const created = await insertOffer({ entryId: other.id, patientId: 2, slotId: 1 });
  assert.equal(created.status, "open");
  const rows = await query(
    `select status from waitlist_offers where slot_id = $1 order by id`,
    [1]
  );
  assert.deepEqual(rows.map((row) => row.status), ["declined", "open"]);
});

test("closed_reason is empty unless the offer is closed with one of the six codes", async () => {
  const entry = await insertDoctorEntry(1, 1);
  await expectCode(
    () => insertOffer({
      entryId: entry.id,
      patientId: 1,
      slotId: 1,
      status: "open",
      closedReason: "overlap",
    }),
    "23514"
  );
  await expectCode(
    () => insertOffer({
      entryId: entry.id,
      patientId: 1,
      slotId: 1,
      status: "closed",
      closedReason: null,
    }),
    "23514"
  );
  await expectCode(
    () => insertOffer({
      entryId: entry.id,
      patientId: 1,
      slotId: 1,
      status: "closed",
      closedReason: "not-a-code",
    }),
    "23514"
  );
  const closed = await insertOffer({
    entryId: entry.id,
    patientId: 1,
    slotId: 1,
    status: "closed",
    closedReason: "slot_not_for_offer",
  });
  assert.equal(closed.status, "closed");
  assert.equal(closed.closed_reason, "slot_not_for_offer");
});

test("an offer type outside in_person and online is rejected", async () => {
  const entry = await insertDoctorEntry(1, 1);
  await expectCode(
    () => insertOffer({ entryId: entry.id, patientId: 1, slotId: 1, type: "phone" }),
    "23514"
  );
});

test("an entry status outside active and removed is rejected", async () => {
  await expectCode(
    () => insertDoctorEntry(1, 1, { status: "waiting" }),
    "23514"
  );
});

test("a message stores past_start, rejects an unknown kind, and defaults to recorded", async () => {
  const recorded = await query(
    `insert into waitlist_messages (
       audience, patient_id, slot_id, source_appointment_id, kind
     ) values ('staff', null, $1, $2, 'past_start')
     returning status, patient_id, offer_id, kind`,
    [1, 1]
  );
  assert.equal(recorded[0].status, "recorded");
  assert.equal(recorded[0].patient_id, null);
  assert.equal(recorded[0].offer_id, null);
  assert.equal(recorded[0].kind, "past_start");

  const delivered = await query(
    `insert into waitlist_messages (
       audience, patient_id, offer_id, slot_id, source_appointment_id, kind, status
     ) values ('patient', $1, null, $2, $3, 'invited', 'not_delivered')
     returning status`,
    [1, 1, 1]
  );
  assert.equal(delivered[0].status, "not_delivered");

  await expectCode(
    () => query(
      `insert into waitlist_messages (
         audience, slot_id, source_appointment_id, kind
       ) values ('staff', $1, $2, 'sms')`,
      [1, 1]
    ),
    "23514"
  );
});

test("two concurrent active inserts for the same patient and doctor leave one row", async () => {
  const results = await Promise.allSettled([
    insertDoctorEntry(1, 1),
    insertDoctorEntry(1, 1),
  ]);
  const failed = results.filter((item) => item.status === "rejected");
  assert.equal(results.filter((item) => item.status === "fulfilled").length, 1);
  assert.equal(failed.length, 1);
  assert.equal(failed[0].reason.code, "23505");
  const rows = await query(
    `select count(*)::int as n
     from waitlist_entries
     where patient_id = $1 and doctor_id = $2 and status = 'active'`,
    [1, 1]
  );
  assert.equal(rows[0].n, 1);
});

test("two concurrent active inserts for the same specialization leave one row", async () => {
  const results = await Promise.allSettled([
    insertSpecializationEntry(1, 2),
    insertSpecializationEntry(1, 2),
  ]);
  assert.equal(results.filter((item) => item.status === "fulfilled").length, 1);
  assert.equal(results.filter((item) => item.status === "rejected").length, 1);
  const rows = await query(
    `select count(*)::int as n
     from waitlist_entries
     where patient_id = $1 and specialization_id = $2 and status = 'active'`,
    [1, 2]
  );
  assert.equal(rows[0].n, 1);
});

test("two concurrent open offers for one patient leave one open offer", async () => {
  const entry = await insertDoctorEntry(1, 1);
  const results = await Promise.allSettled([
    insertOffer({ entryId: entry.id, patientId: 1, slotId: 1 }),
    insertOffer({ entryId: entry.id, patientId: 1, slotId: 3 }),
  ]);
  assert.equal(results.filter((item) => item.status === "fulfilled").length, 1);
  assert.equal(results.filter((item) => item.status === "rejected").length, 1);
  const rows = await query(
    `select count(*)::int as n from waitlist_offers where patient_id = $1 and status = 'open'`,
    [1]
  );
  assert.equal(rows[0].n, 1);
});

test("two concurrent open offers for one slot leave one open offer", async () => {
  const first = await insertDoctorEntry(1, 1);
  const second = await insertDoctorEntry(2, 1);
  const results = await Promise.allSettled([
    insertOffer({ entryId: first.id, patientId: 1, slotId: 1 }),
    insertOffer({ entryId: second.id, patientId: 2, slotId: 1 }),
  ]);
  assert.equal(results.filter((item) => item.status === "fulfilled").length, 1);
  assert.equal(results.filter((item) => item.status === "rejected").length, 1);
  const rows = await query(
    `select count(*)::int as n from waitlist_offers where slot_id = $1 and status = 'open'`,
    [1]
  );
  assert.equal(rows[0].n, 1);
});
