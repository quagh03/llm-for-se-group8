const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate, readSource } =
  createSession();

test("AC-09.1 staff sees every active entry and the person being invited", async () => {
  await joinWaitlist(1, { doctorId: 1 });
  await joinWaitlist(3, { specializationId: 2 });
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.equal(staff.response.status, 200);
  assert.equal(staff.body.data.entries.length, 2);
  assert.equal(staff.body.data.entries.find((entry) => entry.doctorId === 1).doctorName, "BS. Phạm Mạnh Hùng");
  assert.equal(
    staff.body.data.entries.find((entry) => entry.specializationId === 2).specializationName,
    "Da liễu",
  );
  const open = staff.body.data.offers.find((offer) => offer.status === "open");
  assert.equal(open.patientId, 1);
  assert.ok(open.patientName);
  assert.equal(JSON.stringify(staff.body).includes("0901"), false);
  assert.equal(open.patientMessageStatus, "recorded");
});

test("AC-09.2 staff sees accepted, declined, expired, and closed outcomes", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ startTime: "13:00", endTime: "13:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const offer = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await request(`/api/waitlist-offers/${offer.id}/respond`, {
    method: "POST",
    headers: headers(3),
    body: JSON.stringify({ choice: "từ chối" }),
  });
  const declined = await request("/api/waitlist", { headers: headers(2) });
  assert.ok(declined.body.data.offers.some((item) => item.status === "declined"));

  await query("update waitlist_offers set status = 'expired', closed_reason = null where id = $1", [offer.id]);
  const expired = await request("/api/waitlist", { headers: headers(2) });
  assert.ok(expired.body.data.offers.some((item) => item.status === "expired"));

  await query(
    "update waitlist_offers set status = 'closed', closed_reason = 'not_valid' where id = $1",
    [offer.id],
  );
  const closed = await request("/api/waitlist", { headers: headers(2) });
  assert.equal(closed.body.data.offers[0].closedReason, "not_valid");
});

test("AC-09.3 a patient cannot open the staff list", async () => {
  const denied = await request("/api/waitlist", { headers: headers(1) });
  assert.equal(denied.response.status, 403);
  assert.equal(denied.body.error, "Không đủ quyền");
});

test("AC-09.4 an open offer hides no_candidate and exhausted for that slot", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ startTime: "14:00", endTime: "14:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const offer = (await query("select id, slot_id, source_appointment_id from waitlist_offers"))[0];
  await query(
    `insert into waitlist_messages (audience, slot_id, source_appointment_id, kind)
     values ('staff', $1, $2, 'no_candidate'), ('staff', $1, $2, 'exhausted')`,
    [offer.slot_id, offer.source_appointment_id],
  );
  const staff = await request("/api/waitlist", { headers: headers(2) });
  assert.equal(
    staff.body.data.messages.some((item) => item.kind === "no_candidate" || item.kind === "exhausted"),
    false,
  );
});

test("staff view contains the locked sentences", async () => {
  const state = readSource("public", "js", "state.js");
  const view = readSource("public", "js", "views", "staff.js");
  const page = readSource("public", "index.html");
  for (const sentence of [
    "Đã mời ",
    "Có lịch mới",
    "không có người chờ phù hợp",
    "đã xét hết danh sách, không ai nhận",
    "suất không được mời vì còn dưới 30 phút",
    "suất không được mời vì đã qua giờ bắt đầu",
    "Tin chưa tới",
  ]) {
    assert.equal(state.includes(sentence), true, sentence);
  }
  const waitlist = view.slice(view.indexOf("export async function loadStaffWaitlist"));
  assert.equal(waitlist.includes("patientPhone"), false);
  assert.equal(view.includes("doctorName"), true);
  assert.equal(view.includes("specializationName"), true);
  assert.equal(waitlist.includes("waitlistCopy"), true);
  assert.equal(waitlist.includes("Khẩn"), true);
  assert.equal(page.includes('id="staffWaitlist"'), true);
  assert.equal(page.includes('id="staffWaitlistPatientId"'), true);
});
