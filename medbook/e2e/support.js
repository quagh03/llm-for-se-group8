const { expect } = require("@playwright/test");
const { seed } = require("../src/db/seed");
const { pool } = require("../src/db/pool");

const NAMES = {
  "an@medbook.local": "Nguyễn Minh An",
  "linh@medbook.local": "Trần Hà Linh",
  "huy@medbook.local": "Lê Quang Huy",
  "nhi@medbook.local": "Phạm Thảo Nhi",
  "nam@medbook.local": "Đỗ Hoàng Nam",
  "mai.staff@medbook.local": "Điều phối viên Mai",
};

const DASH = "–";

async function resetDb() {
  await seed({ reset: true });
}

async function closePool() {
  await pool.end();
}

async function slotDate(slotId) {
  const result = await pool.query(
    "select to_char(date, 'YYYY-MM-DD') as date from slots where id = $1",
    [slotId],
  );
  return result.rows[0].date;
}

function hoChiMinh(date) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts = Object.fromEntries(
    fmt.formatToParts(date).map((part) => [part.type, part.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  };
}

function under30Window() {
  const blocked = new Set(["08:00", "08:30", "09:30", "10:00", "14:00", "15:00", "16:00"]);
  for (let add = 12; add <= 25; add += 1) {
    const startAt = new Date(Date.now() + add * 60 * 1000);
    const endAt = new Date(startAt.getTime() + 20 * 60 * 1000);
    const start = hoChiMinh(startAt);
    const end = hoChiMinh(endAt);
    if (start.date !== end.date || start.time >= end.time || blocked.has(start.time)) continue;
    return { date: start.date, start: start.time, end: end.time };
  }
  return null;
}

function targetSelect(email) {
  return email.includes("staff") ? "#staffWaitlistTarget" : "#patientWaitlistTarget";
}

async function waitReady(page, email) {
  await expect(page.locator("#apiStatus")).toHaveText("Đã kết nối");
  await expect(page.locator(`${targetSelect(email)} option`)).not.toHaveCount(0);
}

async function login(page, email) {
  await page.goto("/");
  await page.locator("#loginEmail").fill(email);
  await page.locator("#loginPassword").fill("demo123");
  await page.locator('#loginForm button[type="submit"]').click();
  await expect(page.locator("#toast")).toHaveText(`Xin chào ${NAMES[email]}`);
  await waitReady(page, email);
}

async function openSession(browser, email) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await login(page, email);
  return { context, page, email };
}

async function withSessions(browser, emails, run) {
  const opened = [];
  try {
    for (const email of emails) {
      opened.push(await openSession(browser, email));
    }
    const byEmail = Object.fromEntries(opened.map((session) => [session.email, session]));
    await run(byEmail);
  } finally {
    for (const session of opened) {
      await session.context.close();
    }
  }
}

async function reloadApp(page, email) {
  await page.reload();
  await waitReady(page, email);
}

async function chooseTarget(page, email, label) {
  const select = page.locator(targetSelect(email));
  await select.selectOption({ label });
}

async function patientJoin(page, label) {
  await chooseTarget(page, "an@medbook.local", label);
  await page.locator("#patientWaitlistAdd").click();
  await expect(page.locator("#toast")).toHaveText("Đã ghi danh");
}

async function staffJoin(page, patientId, label) {
  await page.locator("#staffWaitlistPatientId").fill(String(patientId));
  await chooseTarget(page, "mai.staff@medbook.local", label);
  await page.locator("#staffWaitlistAdd").click();
  await expect(page.locator("#toast")).toHaveText("Đã ghi giúp");
}

async function setPriority(page, patientName, destination, level) {
  const card = () =>
    page
      .locator("#staffWaitlistEntries article")
      .filter({ hasText: patientName })
      .filter({ hasText: destination });
  await card().getByRole("button", { name: level, exact: true }).click();
  await expect(page.locator("#toast")).toHaveText("Đã gán mức");
  await expect(card().locator(".rail-meta")).toHaveText(level);
}

async function removeCard(page, root, text) {
  const card = page.locator(`${root} article`).filter({ hasText: text });
  await expect(card).toHaveCount(1);
  await card.getByRole("button", { name: "Gỡ" }).click();
  await expect(page.locator("#toast")).toHaveText("Đã gỡ dòng chờ");
}

function timedRow(page, root, startTime, doctorName) {
  return page
    .locator(`${root} .rail-row`)
    .filter({ hasText: doctorName })
    .filter({
      has: page.locator("b", { hasText: new RegExp(`^${startTime.replace(".", "\\.")}$`) }),
    });
}

async function book(page, doctorName, date, startTime, type = "in_person") {
  await page.locator("#appointmentType").selectOption(type);
  await page.locator("#slotDate").fill(date);
  await page.locator("#doctorSearch").fill(doctorName.replace(/^BS\.\s*/, ""));
  await page.locator("#searchDoctorsBtn").click();
  const doctors = page.locator("#doctorList .doctor");
  await expect(doctors).toHaveCount(1);
  await doctors.getByRole("button", { name: "Xem giờ" }).click();
  const row = timedRow(page, "#slotList", startTime, doctorName);
  await expect(row).toHaveCount(1);
  await row.getByRole("button", { name: "Giữ chỗ" }).click();
  await expect(page.locator("#toast")).toHaveText("Đã giữ chỗ, chờ nhân viên xác nhận");
}

async function cancelMine(page, doctorName) {
  const row = page.locator("#myAppointments .rail-row").filter({ hasText: doctorName });
  await expect(row).toHaveCount(1);
  await row.getByRole("button", { name: "Hủy" }).click();
  await expect(row.locator(".chip")).toHaveText("Đã hủy");
}

async function showStaffDay(page, date) {
  await page.locator("#staffDate").fill(date);
  await page.locator("#loadStaffAppointments").click();
}

async function staffCancel(page, date, startTime, doctorName) {
  await showStaffDay(page, date);
  const row = timedRow(page, "#staffAppointments", startTime, doctorName);
  await expect(row).toHaveCount(1);
  await row.getByRole("button", { name: "Hủy" }).click();
  await expect(timedRow(page, "#staffAppointments", startTime, doctorName).locator(".chip")).toHaveText(
    "Đã hủy",
  );
}

async function staffConfirm(page, date, startTime, doctorName) {
  await showStaffDay(page, date);
  const row = timedRow(page, "#staffAppointments", startTime, doctorName);
  await row.getByRole("button", { name: "Xác nhận" }).click();
  await expect(page.locator("#toast")).toHaveText("Đã xác nhận lịch hẹn");
  await expect(timedRow(page, "#staffAppointments", startTime, doctorName).locator(".chip")).toHaveText(
    "Đã xác nhận",
  );
}

async function addSlot(page, doctorLabel, date, start, end) {
  await page.locator("#slotDoctor").selectOption({ label: doctorLabel });
  await page.locator("#newSlotDate").fill(date);
  await page.locator("#newSlotStart").fill(start);
  await page.locator("#newSlotEnd").fill(end);
  await page.locator('#slotForm button[type="submit"]').click();
  await expect(page.locator("#toast")).toHaveText("Đã thêm khung giờ");
}

async function visibleTexts(locator) {
  const texts = await locator.allTextContents();
  return texts.map((text) => text.trim()).filter(Boolean);
}

function expectFifteenMinutes(line) {
  const match = line.match(/hạn\s+(\S+)/);
  expect(match).toBeTruthy();
  const delta = new Date(match[1]).getTime() - Date.now();
  expect(delta).toBeGreaterThan(13 * 60 * 1000);
  expect(delta).toBeLessThan(16 * 60 * 1000);
}

module.exports = {
  NAMES,
  DASH,
  resetDb,
  closePool,
  slotDate,
  under30Window,
  login,
  openSession,
  withSessions,
  reloadApp,
  patientJoin,
  staffJoin,
  setPriority,
  removeCard,
  book,
  cancelMine,
  staffCancel,
  staffConfirm,
  addSlot,
  showStaffDay,
  visibleTexts,
  expectFifteenMinutes,
  timedRow,
};
