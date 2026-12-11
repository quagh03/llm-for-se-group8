const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate, readSource } =
  createSession();

test("AC-03.1 patient sees only their entry, offer, and expiry", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  await joinWaitlist(1, { doctorId: 2 });
  const slot = await createSlot();
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const mine = await request("/api/my-waitlist", { headers: headers(3) });
  assert.equal(mine.response.status, 200);
  assert.equal(mine.body.data.entries.length, 1);
  assert.equal(mine.body.data.entries[0].patientId, 2);
  assert.equal(mine.body.data.entries[0].doctorName, "BS. Phạm Mạnh Hùng");
  assert.equal(mine.body.data.offers.length, 1);
  assert.match(mine.body.data.offers[0].expiresAt, /\+07:00$/);
  assert.equal(mine.body.data.offers[0].patientMessageStatus, undefined);
  const other = await request("/api/my-waitlist", { headers: headers(1) });
  assert.equal(other.body.data.offers.length, 0);
  assert.equal(JSON.stringify(mine.body).includes("0901"), false);
});

test("AC-03.2 a not_delivered message still shows the offer and its stored expiry", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ startTime: "11:00", endTime: "11:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const before = await request("/api/my-waitlist", { headers: headers(3) });
  const offer = before.body.data.offers[0];
  await query(
    `update waitlist_messages set status = 'not_delivered'
     where offer_id = $1 and audience = 'patient'`,
    [offer.id],
  );
  const after = await request("/api/my-waitlist", { headers: headers(3) });
  assert.equal(after.body.data.offers[0].expiresAt, offer.expiresAt);
  assert.equal(after.body.data.offers[0].status, "open");
  assert.equal(after.body.data.messages.some((item) => item.kind === "not_delivered"), false);
  assert.equal(JSON.stringify(after.body).includes("lỗi"), false);
});

test("AC-03.3 closed offers keep a reason and are not declined", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ startTime: "12:00", endTime: "12:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 1);
  const open = (await request("/api/my-waitlist", { headers: headers(3) })).body.data.offers[0];
  await query(
    "update waitlist_offers set status = 'closed', closed_reason = 'overlap' where id = $1",
    [open.id],
  );
  const mine = await request("/api/my-waitlist", { headers: headers(3) });
  assert.equal(mine.body.data.offers[0].status, "closed");
  assert.equal(mine.body.data.offers[0].closedReason, "overlap");
  assert.notEqual(mine.body.data.offers[0].status, "declined");
});

test("AC-03.4 and AC-03.5 staff cannot open the patient list and a patient needs a header", async () => {
  const staff = await request("/api/my-waitlist", { headers: headers(2) });
  assert.equal(staff.response.status, 403);
  assert.equal(staff.body.error, "Không đủ quyền");
  const anon = await request("/api/my-waitlist");
  assert.equal(anon.response.status, 401);
});

test("patient view contains the locked outcome sentences", async () => {
  const state = readSource("public", "js", "state.js");
  const view = readSource("public", "js", "views", "patient.js");
  const page = readSource("public", "index.html");
  for (const sentence of [
    "Lịch đã đặt, chờ xác nhận",
    "Đề xuất đã kết thúc. Kết cục: đã từ chối",
    "Đề xuất đã kết thúc. Kết cục: quá hạn",
    "không còn hiệu lực",
    "dòng chờ đã được gỡ",
    "trùng giờ với lịch đang có",
    "không còn trong danh sách chờ",
    "suất không còn dành cho đề xuất này",
    "đã có lịch trên suất này",
  ]) {
    assert.equal(state.includes(sentence), true, sentence);
  }
  assert.equal(view.includes("waitlistCopy"), true);
  assert.equal(view.includes("doctorName"), true);
  assert.equal(view.includes("specializationName"), true);
  assert.equal(view.includes("Thường"), true);
  assert.equal(view.includes("Khẩn"), true);
  assert.equal(view.includes("Ưu tiên"), true);
  assert.equal(view.includes("data-accept"), true);
  assert.equal(view.includes("data-decline"), true);
  assert.equal(view.includes("not_delivered"), false);
  assert.equal(page.includes('id="patientWaitlist"'), true);
});
