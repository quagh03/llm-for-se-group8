const { test, expect } = require("@playwright/test");
const {
  DASH,
  resetDb,
  closePool,
  slotDate,
  under30Window,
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
  visibleTexts,
  expectFifteenMinutes,
  timedRow,
} = require("./support");

const AN = "an@medbook.local";
const LINH = "linh@medbook.local";
const HUY = "huy@medbook.local";
const NHI = "nhi@medbook.local";
const NAM = "nam@medbook.local";
const STAFF = "mai.staff@medbook.local";

const HUNG = "BS. Phạm Mạnh Hùng";
const MAI = "BS. Nguyễn Thu Mai";
const QUAN = "BS. Lê Minh Quân";
const TUAN = "BS. Hoàng Anh Tuấn";
const HA = "BS. Vũ Ngọc Hà";
const BAO = "BS. Đặng Quốc Bảo";

const SLOT = {
  hung: `${HUNG} · Tim mạch`,
  mai: `${MAI} · Da liễu`,
  quan: `${QUAN} · Nhi khoa`,
  tuan: `${TUAN} · Tim mạch`,
  ha: `${HA} · Tai mũi họng`,
  bao: `${BAO} · Cơ xương khớp`,
};

test.beforeEach(async () => {
  await resetDb();
});

test.afterAll(async () => {
  await resetDb();
  await closePool();
});

test("AC-01.1 bệnh nhân ghi danh một bác sĩ", async ({ browser }) => {
  // AC-01.1 / US-01 / đường chính: một đích là bác sĩ, mức Thường, có mốc ghi nhận.
  await withSessions(browser, [AN], async (session) => {
    const page = session[AN].page;
    // Chọn bác sĩ Phạm Mạnh Hùng và bấm Ghi danh.
    await patientJoin(page, HUNG);
    const card = page.locator("#patientWaitlistEntries article");
    // Thấy đúng một dòng, đích là bác sĩ đó, mức Thường, có mốc thời gian.
    await expect(card).toHaveCount(1);
    await expect(card.locator(".rail-title")).toHaveText(HUNG);
    await expect(card.locator(".rail-meta")).toHaveText(/Thường · \d{4}-\d{2}-\d{2}T/);
  });
});

test("AC-01.2 bệnh nhân ghi danh một chuyên khoa", async ({ browser }) => {
  // AC-01.2 / US-01 / đường khác: đích chỉ là chuyên khoa, mức Thường.
  await withSessions(browser, [AN], async (session) => {
    const page = session[AN].page;
    // Chọn chuyên khoa Tim mạch và bấm Ghi danh.
    await patientJoin(page, "Tim mạch");
    const card = page.locator("#patientWaitlistEntries article");
    // Dòng hiện tên chuyên khoa, không hiện tên bác sĩ.
    await expect(card).toHaveCount(1);
    await expect(card.locator(".rail-title")).toHaveText("Tim mạch");
    await expect(card.locator(".rail-meta")).toContainText("Thường");
  });
});

test("AC-01.3 ghi lại sau khi gỡ thì mốc chờ là lần mới", async ({ browser }) => {
  // AC-01.3 / US-01 / đường khác: gỡ rồi ghi lại, mốc bắt đầu chờ đổi.
  await withSessions(browser, [AN], async (session) => {
    const page = session[AN].page;
    // Ghi danh bác sĩ Hùng, nhớ mốc trên dòng.
    await patientJoin(page, HUNG);
    const before = await page.locator("#patientWaitlistEntries .rail-meta").innerText();
    // Gỡ dòng đó.
    await removeCard(page, "#patientWaitlistEntries", HUNG);
    await expect(page.locator("#patientWaitlistEntries")).toContainText("Chưa có dòng chờ");
    // Đợi sang giây tiếp theo rồi ghi lại cùng đích.
    await page.waitForTimeout(1100);
    await patientJoin(page, HUNG);
    // Dòng mới có mốc khác mốc đã gỡ.
    await expect(page.locator("#patientWaitlistEntries article")).toHaveCount(1);
    await expect(page.locator("#patientWaitlistEntries .rail-meta")).not.toHaveText(before);
  });
});

test("AC-01.5 ghi trùng cùng đích thì dòng cũ giữ nguyên", async ({ browser }) => {
  // AC-01.5 / US-01 / ngoại lệ: lần ghi sau bị từ chối, mốc không đổi.
  await withSessions(browser, [AN], async (session) => {
    const page = session[AN].page;
    // Ghi danh lần đầu và nhớ mốc.
    await patientJoin(page, HUNG);
    const before = await page.locator("#patientWaitlistEntries .rail-meta").innerText();
    // Bấm Ghi danh lại đúng bác sĩ đó.
    await page.locator("#patientWaitlistTarget").selectOption({ label: HUNG });
    await page.locator("#patientWaitlistAdd").click();
    // Thấy báo đã có dòng, vẫn một dòng, mốc như cũ.
    await expect(page.locator("#toast")).toHaveText("Đã có dòng chờ cho đích này");
    await expect(page.locator("#patientWaitlistEntries article")).toHaveCount(1);
    await expect(page.locator("#patientWaitlistEntries .rail-meta")).toHaveText(before);
  });
});

test("AC-02.1 bệnh nhân gỡ dòng của mình", async ({ browser }) => {
  // AC-02.1 / US-02 / đường chính: dòng biến mất và lần chọn sau không mời người đã gỡ.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, HUY, AN, STAFF], async (session) => {
    // Linh và Huy cùng ghi danh bác sĩ Mai.
    await patientJoin(session[LINH].page, MAI);
    await patientJoin(session[HUY].page, MAI);
    // Linh bấm Gỡ dòng của mình.
    await removeCard(session[LINH].page, "#patientWaitlistEntries", MAI);
    await expect(session[LINH].page.locator("#patientWaitlistEntries")).toContainText("Chưa có dòng chờ");
    // An giữ rồi hủy suất Mai để kích hoạt chọn người.
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    await reloadApp(session[HUY].page, HUY);
    await reloadApp(session[LINH].page, LINH);
    // Người được mời là Huy. Linh không còn đề xuất.
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Lê Quang Huy");
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText("Đang mời");
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
  });
});

test("AC-02.2 gỡ một trong hai đích thì đích kia còn mốc cũ", async ({ browser }) => {
  // AC-02.2 / US-02 / đường khác: chỉ dòng được gỡ biến mất.
  await withSessions(browser, [LINH], async (session) => {
    const page = session[LINH].page;
    // Ghi hai đích: bác sĩ Hùng và chuyên khoa Tim mạch.
    await patientJoin(page, HUNG);
    await patientJoin(page, "Tim mạch");
    const kept = page.locator("#patientWaitlistEntries article").filter({ hasText: "Tim mạch" });
    const before = await kept.locator(".rail-meta").innerText();
    // Gỡ dòng bác sĩ Hùng.
    await removeCard(page, "#patientWaitlistEntries", HUNG);
    // Dòng Tim mạch còn, đúng mốc đã ghi.
    await expect(page.locator("#patientWaitlistEntries article")).toHaveCount(1);
    await expect(kept.locator(".rail-meta")).toHaveText(before);
  });
});

test("AC-03.1 bệnh nhân thấy đích, đề xuất và hạn của mình", async ({ browser }) => {
  // AC-03.1 / US-03 / đường chính: thấy dòng của mình, đề xuất đang mở, thời điểm hết hạn.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, HUY, AN], async (session) => {
    // Huy ghi danh bác sĩ khác. Linh ghi danh Mai.
    await patientJoin(session[HUY].page, HUNG);
    await patientJoin(session[LINH].page, MAI);
    // An hủy suất Mai để tạo đề xuất cho Linh.
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    await reloadApp(session[HUY].page, HUY);
    const offer = session[LINH].page.locator("#patientWaitlistOffers");
    // Linh thấy đích Mai, đề xuất đang mở và hạn. Không thấy tên Huy.
    await expect(session[LINH].page.locator("#patientWaitlistEntries")).toContainText(MAI);
    await expect(offer).toContainText("Đang mời");
    await expect(offer).toContainText("hạn");
    await expect(offer).toContainText(date);
    await expect(session[LINH].page.locator("#patientWaitlist")).not.toContainText("Lê Quang Huy");
    // Huy không thấy đề xuất của Linh. Ô chọn đích vẫn liệt kê mọi bác sĩ, nên chỉ xét dòng và đề xuất.
    await expect(session[HUY].page.locator("#patientWaitlistEntries")).not.toContainText(MAI);
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
  });
});

test("AC-03.3 bệnh nhân thấy đề xuất đã từ chối", async ({ browser }) => {
  // AC-03.3 / US-03 / đường khác: đề xuất đã kết thúc hiện đúng kết cục đã từ chối.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, AN], async (session) => {
    // Tạo đề xuất đang mở cho Linh rồi bấm Từ chối.
    await patientJoin(session[LINH].page, MAI);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    await session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Từ chối" }).click();
    // Hết nút trả lời. Kết cục trên thẻ và trong tin là đã từ chối.
    await expect(session[LINH].page.locator("#toast")).toHaveText("Đã từ chối đề xuất");
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText(
      "Đề xuất đã kết thúc. Kết cục: đã từ chối",
    );
    await expect(
      session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Chấp nhận" }),
    ).toHaveCount(0);
    expect(await visibleTexts(session[LINH].page.locator("#patientWaitlistMessages .rail-meta"))).toEqual([
      "Đề xuất đã kết thúc. Kết cục: đã từ chối",
    ]);
  });
});

test("AC-03.4 người chưa đăng nhập không xem được chỗ của mình", async ({ page }) => {
  // AC-03.4 / US-03 / ngoại lệ: chưa đăng nhập thì không vào danh sách chờ.
  // Mở ứng dụng, không gửi form đăng nhập.
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Đăng nhập" })).toBeVisible();
  await expect(page.locator("#appShell")).toBeHidden();
  await expect(page.locator("#patientWaitlist")).toBeHidden();
});

test("AC-03.5 bệnh nhân không thấy dữ liệu của người khác", async ({ browser }) => {
  // AC-03.5 / US-03 / ngoại lệ: không thấy dòng và đề xuất của bệnh nhân kia.
  const date = await slotDate(5);
  await withSessions(browser, [STAFF, LINH, AN], async (session) => {
    // Nhân viên ghi giúp Linh. An hủy suất để Linh có đề xuất.
    await staffJoin(session[STAFF].page, 2, MAI);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[AN].page, AN);
    // Chỗ danh sách chờ của An không có tên Linh và không có đề xuất của suất Mai.
    await expect(session[AN].page.locator("#patientWaitlist")).not.toContainText("Trần Hà Linh");
    await expect(session[AN].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
    await expect(session[AN].page.locator("#staffWaitlist")).toBeHidden();
  });
});

test("AC-04.1 bệnh nhân chấp nhận đề xuất trong hạn", async ({ browser }) => {
  // AC-04.1 / US-04 / đường chính: chấp nhận tạo lịch chờ xác nhận, gỡ đúng đích, giữ đích kia.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, AN, STAFF], async (session) => {
    // Linh chờ Mai và thêm một đích khác.
    await patientJoin(session[LINH].page, MAI);
    await patientJoin(session[LINH].page, "Tim mạch");
    // An hủy suất Mai hình thức trực tiếp.
    await book(session[AN].page, MAI, date, "10:30", "in_person");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    // Linh bấm Chấp nhận.
    await session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Chấp nhận" }).click();
    await expect(session[LINH].page.locator("#toast")).toHaveText("Đã chấp nhận đề xuất");
    const maiRow = session[LINH].page.locator("#myAppointments .rail-row").filter({ hasText: MAI });
    const tuanRow = session[LINH].page.locator("#myAppointments .rail-row").filter({ hasText: TUAN });
    // Lịch mới của Mai đang chờ xác nhận, hình thức trực tiếp. Lịch Tuấn sẵn có không bị dời.
    await expect(maiRow.locator(".chip")).toHaveText("Chờ xác nhận");
    await expect(maiRow).toContainText("Khám trực tiếp");
    await expect(tuanRow.locator(".chip")).toHaveText("Đã xác nhận");
    // Đích Mai đã gỡ. Đích Tim mạch còn. Đúng một câu lịch đã đặt.
    await expect(session[LINH].page.locator("#patientWaitlistEntries")).not.toContainText(MAI);
    await expect(session[LINH].page.locator("#patientWaitlistEntries")).toContainText("Tim mạch");
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Lịch đã đặt, chờ xác nhận");
    expect(await visibleTexts(session[LINH].page.locator("#patientWaitlistMessages .rail-meta"))).toEqual([
      "Lịch đã đặt, chờ xác nhận",
    ]);
    // Nhân viên thấy một tin lịch mới. Suất Mai 10:30 đã đặt.
    await reloadApp(session[STAFF].page, STAFF);
    const staffTexts = await visibleTexts(session[STAFF].page.locator("#staffWaitlistMessages .rail-meta"));
    expect(staffTexts.filter((text) => text === "Có lịch mới").length).toBe(1);
    await session[STAFF].page.locator("#staffDate").fill(date);
    await session[STAFF].page.locator("#refreshManageSlots").click();
    await expect(timedRow(session[STAFF].page, "#manageSlots", "10:30", MAI)).toContainText("Đã đặt");
  });
});

test("AC-05.1 bệnh nhân từ chối thì người kế được mời", async ({ browser }) => {
  // AC-05.1 / US-05 / đường chính: từ chối, dòng chờ còn, người kế nhận đề xuất, không tạo lịch.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, HUY, AN, STAFF], async (session) => {
    // Linh ghi danh trước để nhận lượt đầu. Huy ghi danh sau.
    await patientJoin(session[LINH].page, MAI);
    await patientJoin(session[HUY].page, MAI);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    // Linh bấm Từ chối, không nhập lý do.
    await session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Từ chối" }).click();
    await expect(session[LINH].page.locator("#toast")).toHaveText("Đã từ chối đề xuất");
    await reloadApp(session[HUY].page, HUY);
    await reloadApp(session[STAFF].page, STAFF);
    // Dòng của Linh còn. Linh không có lịch Mai. Huy đang được mời.
    await expect(session[LINH].page.locator("#patientWaitlistEntries")).toContainText(MAI);
    await expect(session[LINH].page.locator("#myAppointments")).not.toContainText(MAI);
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText(
      "Đề xuất đã kết thúc. Kết cục: đã từ chối",
    );
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText("Đang mời");
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText(`10:30${DASH}11:00`);
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Lê Quang Huy");
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Đã từ chối");
  });
});

test("AC-06.1 nhân viên ghi giúp một bác sĩ", async ({ browser }) => {
  // AC-06.1 / US-06 / đường chính: dòng của đúng bệnh nhân, đích là bác sĩ.
  await withSessions(browser, [STAFF], async (session) => {
    const page = session[STAFF].page;
    // Nhập mã Linh và chọn bác sĩ Hùng, bấm Ghi giúp.
    await staffJoin(page, 2, HUNG);
    const card = page.locator("#staffWaitlistEntries article");
    await expect(card).toHaveCount(1);
    await expect(card.locator(".rail-title")).toHaveText(`Trần Hà Linh · ${HUNG}`);
  });
});

test("AC-06.2 nhân viên ghi giúp một chuyên khoa", async ({ browser }) => {
  // AC-06.2 / US-06 / đường khác: đích chỉ là chuyên khoa.
  await withSessions(browser, [STAFF], async (session) => {
    const page = session[STAFF].page;
    // Nhập mã Linh và chọn Tim mạch, bấm Ghi giúp.
    await staffJoin(page, 2, "Tim mạch");
    await expect(page.locator("#staffWaitlistEntries .rail-title")).toHaveText("Trần Hà Linh · Tim mạch");
  });
});

test("AC-06.3 mã bệnh nhân không có thật thì không tạo dòng", async ({ browser }) => {
  // AC-06.3 / US-06 / ngoại lệ: nhân viên thấy dữ liệu bệnh nhân sai, không có dòng mới.
  await withSessions(browser, [STAFF], async (session) => {
    const page = session[STAFF].page;
    // Nhập mã không có trong sổ và bấm Ghi giúp.
    await page.locator("#staffWaitlistPatientId").fill("999");
    await page.locator("#staffWaitlistTarget").selectOption({ label: HUNG });
    await page.locator("#staffWaitlistAdd").click();
    await expect(page.locator("#toast")).toHaveText("Không tìm thấy bệnh nhân");
    await expect(page.locator("#staffWaitlistEntries")).toContainText("Chưa có dòng chờ");
  });
});

test("AC-06.4 ghi giúp trùng đích thì mốc cũ không đổi", async ({ browser }) => {
  // AC-06.4 / US-06 / ngoại lệ: lần sau bị từ chối, dòng cũ giữ mốc.
  await withSessions(browser, [STAFF, LINH], async (session) => {
    // Ghi giúp Linh chờ Hùng.
    await staffJoin(session[STAFF].page, 2, HUNG);
    await reloadApp(session[LINH].page, LINH);
    const before = await session[LINH].page.locator("#patientWaitlistEntries .rail-meta").innerText();
    // Bấm Ghi giúp lần nữa cùng bệnh nhân, cùng bác sĩ.
    await session[STAFF].page.locator("#staffWaitlistPatientId").fill("2");
    await session[STAFF].page.locator("#staffWaitlistTarget").selectOption({ label: HUNG });
    await session[STAFF].page.locator("#staffWaitlistAdd").click();
    await expect(session[STAFF].page.locator("#toast")).toHaveText("Đã có dòng chờ cho đích này");
    // Linh vẫn một dòng, cùng mốc.
    await reloadApp(session[LINH].page, LINH);
    await expect(session[LINH].page.locator("#patientWaitlistEntries article")).toHaveCount(1);
    await expect(session[LINH].page.locator("#patientWaitlistEntries .rail-meta")).toHaveText(before);
  });
});

test("AC-06.5 người không phải nhân viên không có cửa ghi giúp", async ({ browser }) => {
  // AC-06.5 / US-06 / ngoại lệ: bệnh nhân không thấy ghi giúp; khi đăng xuất thì về cửa đăng nhập.
  await withSessions(browser, [AN], async (session) => {
    const page = session[AN].page;
    // Màn bệnh nhân có Ghi danh, không có Ghi giúp.
    await expect(page.getByRole("button", { name: "Ghi danh" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Ghi giúp" })).toBeHidden();
    // Bấm Đăng xuất.
    await page.locator("#logoutBtn").click();
    await expect(page.locator("#loginScreen")).toBeVisible();
    await expect(page.locator("#appShell")).toBeHidden();
  });
});

test("AC-07.1 nhân viên gỡ một dòng chờ", async ({ browser }) => {
  // AC-07.1 / US-07 / đường chính: dòng biến mất và lần chọn sau không xét người đó.
  const date = await slotDate(3);
  await withSessions(browser, [STAFF, LINH, HUY, AN], async (session) => {
    await patientJoin(session[LINH].page, HUNG);
    await patientJoin(session[HUY].page, HUNG);
    await reloadApp(session[STAFF].page, STAFF);
    // Nhân viên gỡ dòng của Linh.
    await removeCard(session[STAFF].page, "#staffWaitlistEntries", "Trần Hà Linh");
    await expect(session[STAFF].page.locator("#staffWaitlistEntries")).not.toContainText("Trần Hà Linh");
    // An giữ suất Hùng ngày mai. Nhân viên hủy để chọn người.
    await book(session[AN].page, HUNG, date, "09:00");
    await staffCancel(session[STAFF].page, date, "09:00", HUNG);
    // Người được mời là Huy.
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Lê Quang Huy");
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).not.toContainText("Trần Hà Linh");
  });
});

test("AC-07.2 nhân viên gỡ một đích thì đích kia giữ mốc", async ({ browser }) => {
  // AC-07.2 / US-07 / đường khác: dòng không gỡ còn nguyên mốc bắt đầu chờ.
  await withSessions(browser, [LINH, STAFF], async (session) => {
    // Linh tự ghi hai đích.
    await patientJoin(session[LINH].page, HUNG);
    await patientJoin(session[LINH].page, "Tim mạch");
    const before = await session[LINH].page
      .locator("#patientWaitlistEntries article")
      .filter({ hasText: "Tim mạch" })
      .locator(".rail-meta")
      .innerText();
    await reloadApp(session[STAFF].page, STAFF);
    // Nhân viên gỡ dòng bác sĩ, không gỡ dòng chuyên khoa.
    await removeCard(session[STAFF].page, "#staffWaitlistEntries", HUNG);
    await reloadApp(session[LINH].page, LINH);
    const kept = session[LINH].page.locator("#patientWaitlistEntries article").filter({ hasText: "Tim mạch" });
    await expect(session[LINH].page.locator("#patientWaitlistEntries article")).toHaveCount(1);
    await expect(kept.locator(".rail-meta")).toHaveText(before);
  });
});

test("AC-08.1 gán Khẩn thì người đó nhận đề xuất đầu", async ({ browser }) => {
  // AC-08.1 / US-08 / đường chính: Khẩn đứng trước Ưu tiên và Thường.
  const date = await slotDate(5);
  await withSessions(browser, [HUY, NHI, LINH, STAFF, AN], async (session) => {
    // Huy ghi trước nên chờ lâu hơn. Rồi Nhi và Linh.
    await patientJoin(session[HUY].page, MAI);
    await patientJoin(session[NHI].page, MAI);
    await patientJoin(session[LINH].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    // Gán Ưu tiên cho Nhi và Khẩn cho Linh.
    await setPriority(session[STAFF].page, "Phạm Thảo Nhi", MAI, "Ưu tiên");
    await setPriority(session[STAFF].page, "Trần Hà Linh", MAI, "Khẩn");
    // An hủy suất Mai.
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    // Đề xuất đầu là Linh. Không có đề xuất cho Nhi hay Huy.
    await expect(session[STAFF].page.locator("#staffWaitlistOffers article")).toHaveCount(1);
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Trần Hà Linh");
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Trần Hà Linh");
  });
});

test("AC-08.2 hạ Khẩn xuống Thường thì Ưu tiên được mời", async ({ browser }) => {
  // AC-08.2 / US-08 / đường khác: dòng vừa hạ không còn được xét như Khẩn.
  const date = await slotDate(5);
  await withSessions(browser, [HUY, NHI, LINH, STAFF, AN], async (session) => {
    await patientJoin(session[HUY].page, MAI);
    await patientJoin(session[NHI].page, MAI);
    await patientJoin(session[LINH].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    // Gán Khẩn cho Linh, Ưu tiên cho Nhi, rồi hạ Linh về Thường.
    await setPriority(session[STAFF].page, "Trần Hà Linh", MAI, "Khẩn");
    await setPriority(session[STAFF].page, "Phạm Thảo Nhi", MAI, "Ưu tiên");
    await setPriority(session[STAFF].page, "Trần Hà Linh", MAI, "Thường");
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    await expect(session[STAFF].page.locator("#staffWaitlistOffers article")).toHaveCount(1);
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Phạm Thảo Nhi");
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Phạm Thảo Nhi");
  });
});

test("AC-08.3 bệnh nhân tự ghi thì thấy Thường và không có nút mức", async ({ browser }) => {
  // AC-08.3 / US-08 / ngoại lệ: bệnh nhân không tự đặt Khẩn hay Ưu tiên.
  await withSessions(browser, [AN], async (session) => {
    const page = session[AN].page;
    // Bấm Ghi danh. Màn này không có nút Khẩn, Ưu tiên, Thường.
    await patientJoin(page, HUNG);
    await expect(page.locator("#patientWaitlist").getByRole("button", { name: "Khẩn" })).toHaveCount(0);
    await expect(page.locator("#patientWaitlist").getByRole("button", { name: "Ưu tiên" })).toHaveCount(0);
    await expect(page.locator("#patientWaitlistEntries .rail-meta")).toContainText("Thường");
  });
});

test("AC-09.1 nhân viên thấy mọi dòng và người đang được mời", async ({ browser }) => {
  // AC-09.1 / US-09 / đường chính: thấy mọi dòng chờ và đề xuất đang mời.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, HUY, AN, STAFF], async (session) => {
    await patientJoin(session[LINH].page, MAI);
    await patientJoin(session[HUY].page, HUNG);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    // Cả hai bệnh nhân có mặt. Đề xuất đang mời ghi tên Linh.
    await expect(session[STAFF].page.locator("#staffWaitlistEntries")).toContainText("Trần Hà Linh");
    await expect(session[STAFF].page.locator("#staffWaitlistEntries")).toContainText("Lê Quang Huy");
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Trần Hà Linh");
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Đang mời");
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Trần Hà Linh");
  });
});

test("AC-09.2 nhân viên thấy kết cục từ chối và người được mời tiếp", async ({ browser }) => {
  // AC-09.2 / US-09 / đường khác: kết cục từ chối và câu đã sang ai.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, HUY, AN, STAFF], async (session) => {
    await patientJoin(session[LINH].page, MAI);
    await patientJoin(session[HUY].page, MAI);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    // Linh từ chối.
    await session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Từ chối" }).click();
    await reloadApp(session[STAFF].page, STAFF);
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Đã từ chối");
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Lê Quang Huy");
  });
});

test("AC-09.3 người chưa đăng nhập không xem danh sách của quầy", async ({ page }) => {
  // AC-09.3 / US-09 / ngoại lệ: chưa đăng nhập thì không xem toàn bộ danh sách chờ.
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Đăng nhập" })).toBeVisible();
  await expect(page.locator("#staffWaitlist")).toBeHidden();
  await expect(page.locator("#appShell")).toBeHidden();
});

test("AC-09.4 bệnh nhân không thấy toàn bộ danh sách", async ({ browser }) => {
  // AC-09.4 / US-09 / ngoại lệ: bệnh nhân không thấy dòng của người khác.
  await withSessions(browser, [STAFF, AN], async (session) => {
    // Nhân viên ghi hai bệnh nhân.
    await staffJoin(session[STAFF].page, 2, HUNG);
    await staffJoin(session[STAFF].page, 3, MAI);
    await reloadApp(session[AN].page, AN);
    await expect(session[AN].page.locator("#staffWaitlist")).toBeHidden();
    await expect(session[AN].page.locator("#patientWaitlist")).not.toContainText("Trần Hà Linh");
    await expect(session[AN].page.locator("#patientWaitlist")).not.toContainText("Lê Quang Huy");
    await expect(session[AN].page.locator("#patientWaitlistEntries")).toContainText("Chưa có dòng chờ");
  });
});

test("AC-10.1 hủy suất còn đủ giờ thì mời dòng Khẩn", async ({ browser }) => {
  // AC-10.1 / US-10 / đường chính. Không kiểm «không đặt được»: decision.md đã bỏ vế đó.
  const date = await slotDate(5);
  await withSessions(browser, [HUY, LINH, STAFF, AN], async (session) => {
    // Huy ghi trước, chờ lâu hơn. Linh ghi sau.
    await patientJoin(session[HUY].page, MAI);
    await patientJoin(session[LINH].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    // Nhân viên gán Khẩn cho Linh.
    await setPriority(session[STAFF].page, "Trần Hà Linh", MAI, "Khẩn");
    // An giữ suất trực tiếp 10:30 ngày mai rồi hủy. Màn tự gọi kích hoạt.
    await book(session[AN].page, MAI, date, "10:30", "in_person");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    await reloadApp(session[HUY].page, HUY);
    await reloadApp(session[STAFF].page, STAFF);
    const offer = session[LINH].page.locator("#patientWaitlistOffers");
    // Một đề xuất cho Linh: bác sĩ, khoa, ngày, giờ, hình thức, hạn 15 phút. Dòng chờ còn.
    await expect(session[STAFF].page.locator("#staffWaitlistOffers article")).toHaveCount(1);
    await expect(offer.locator(".rail-title")).toContainText(MAI);
    await expect(offer.locator(".rail-title")).toContainText("Da liễu");
    await expect(offer).toContainText(date);
    await expect(offer).toContainText(`10:30${DASH}11:00`);
    await expect(offer).toContainText("Khám trực tiếp");
    await expect(offer).toContainText("Đang mời");
    expectFifteenMinutes(await offer.locator(".rail-meta").first().innerText());
    await expect(session[LINH].page.locator("#patientWaitlistEntries")).toContainText(MAI);
    // Huy không có đề xuất. Nhân viên thấy một câu đã mời Linh.
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
    expect(await visibleTexts(session[STAFF].page.locator("#staffWaitlistMessages .rail-meta"))).toEqual([
      "Đã mời Trần Hà Linh",
    ]);
  });
});

test("AC-10.2 hủy lịch đã xác nhận hình thức online", async ({ browser }) => {
  // AC-10.2 / US-10 / đường khác: lịch đã xác nhận vẫn tạo đề xuất, hình thức là online.
  const date = await slotDate(5);
  await withSessions(browser, [HUY, LINH, STAFF, AN], async (session) => {
    await patientJoin(session[HUY].page, MAI);
    await patientJoin(session[LINH].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    await setPriority(session[STAFF].page, "Trần Hà Linh", MAI, "Khẩn");
    // An giữ suất online. Nhân viên xác nhận rồi hủy.
    await book(session[AN].page, MAI, date, "10:30", "online");
    await staffConfirm(session[STAFF].page, date, "10:30", MAI);
    await staffCancel(session[STAFF].page, date, "10:30", MAI);
    await reloadApp(session[LINH].page, LINH);
    const offer = session[LINH].page.locator("#patientWaitlistOffers");
    await expect(session[STAFF].page.locator("#staffWaitlistOffers article")).toHaveCount(1);
    await expect(offer).toContainText(MAI);
    await expect(offer).toContainText("Tư vấn online");
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Trần Hà Linh");
  });
});

test("AC-10.3 chỉ xét người khớp bác sĩ hoặc đúng chuyên khoa", async ({ browser }) => {
  // AC-10.3 / US-10 / đường khác: bác sĩ khác và chuyên khoa khác không nằm trong tập được mời.
  const date = await slotDate(3);
  await withSessions(browser, [LINH, HUY, NHI, NAM, AN, STAFF], async (session) => {
    // Linh chờ đúng bác sĩ Hùng, ghi trước Huy đang chờ cả khoa Tim mạch.
    await patientJoin(session[LINH].page, HUNG);
    await patientJoin(session[HUY].page, "Tim mạch");
    // Nhi chờ bác sĩ Tuấn. Nam chờ khoa khác.
    await patientJoin(session[NHI].page, TUAN);
    await patientJoin(session[NAM].page, "Da liễu");
    await book(session[AN].page, HUNG, date, "09:00");
    await staffCancel(session[STAFF].page, date, "09:00", HUNG);
    await reloadApp(session[HUY].page, HUY);
    await reloadApp(session[NHI].page, NHI);
    await reloadApp(session[NAM].page, NAM);
    // Người được mời là Linh. Ba người kia không có đề xuất.
    await expect(session[STAFF].page.locator("#staffWaitlistOffers article")).toHaveCount(1);
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Trần Hà Linh");
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
    await expect(session[NHI].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
    await expect(session[NAM].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
  });
});

test("AC-10.6 từ chối thì không mời lại đúng suất và người kế có hạn mới", async ({ browser }) => {
  // AC-10.6 / US-10 / ngoại lệ: người đã từ chối không nhận lại suất này; đề xuất mới hạn 15 phút.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, HUY, AN], async (session) => {
    await patientJoin(session[LINH].page, MAI);
    await patientJoin(session[HUY].page, MAI);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    // Linh từ chối.
    await session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Từ chối" }).click();
    await reloadApp(session[HUY].page, HUY);
    await reloadApp(session[LINH].page, LINH);
    // Linh hết nút chấp nhận và vẫn còn dòng chờ. Huy có đề xuất mới, hạn khoảng 15 phút.
    await expect(session[LINH].page.locator("#patientWaitlistEntries")).toContainText(MAI);
    await expect(
      session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Chấp nhận" }),
    ).toHaveCount(0);
    const huyOffer = session[HUY].page.locator("#patientWaitlistOffers");
    await expect(huyOffer).toContainText("Đang mời");
    expectFifteenMinutes(await huyOffer.locator(".rail-meta").first().innerText());
  });
});

test("AC-10.7 suất còn dưới 30 phút thì không gửi đề xuất", async ({ browser }) => {
  // AC-10.7 / US-10 / ngoại lệ: dưới 30 phút thì nhân viên thấy câu không mời, không có đề xuất.
  const window = under30Window();
  expect(window).toBeTruthy();
  await withSessions(browser, [STAFF, LINH, AN], async (session) => {
    // Nhân viên thêm suất Bảo còn dưới 30 phút. Linh đang chờ bác sĩ đó.
    await addSlot(session[STAFF].page, SLOT.bao, window.date, window.start, window.end);
    await patientJoin(session[LINH].page, BAO);
    // An giữ rồi hủy suất đó.
    await book(session[AN].page, BAO, window.date, window.start);
    await cancelMine(session[AN].page, BAO);
    await reloadApp(session[STAFF].page, STAFF);
    await reloadApp(session[LINH].page, LINH);
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText(
      "suất không được mời vì còn dưới 30 phút",
    );
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Chưa có đề xuất");
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
  });
});

test("AC-10.9 thêm khung giờ không gửi đề xuất", async ({ browser }) => {
  // AC-10.9 / US-10 / ngoại lệ: thêm slot mới không chọn người trong danh sách chờ.
  const date = await slotDate(3);
  await withSessions(browser, [STAFF, LINH], async (session) => {
    await patientJoin(session[LINH].page, QUAN);
    await reloadApp(session[STAFF].page, STAFF);
    // Nhân viên thêm một khung giờ của Quân.
    await addSlot(session[STAFF].page, SLOT.quan, date, "13:00", "13:30");
    await reloadApp(session[STAFF].page, STAFF);
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Chưa có đề xuất");
    expect(await visibleTexts(session[STAFF].page.locator("#staffWaitlistMessages .rail-meta"))).toEqual([]);
  });
});

test("AC-10.11 suất giờ ngược thì không mời và hiện lý do", async ({ browser }) => {
  // AC-10.11 / US-10 / ngoại lệ: giờ kết thúc trước giờ bắt đầu thì không gửi đề xuất.
  const date = await slotDate(3);
  await withSessions(browser, [STAFF, LINH, AN], async (session) => {
    // Thêm suất 10:00–09:30. Linh đang chờ Quân.
    await addSlot(session[STAFF].page, SLOT.quan, date, "10:00", "09:30");
    await patientJoin(session[LINH].page, QUAN);
    // An giữ rồi hủy suất đó.
    await book(session[AN].page, QUAN, date, "10:00");
    await cancelMine(session[AN].page, QUAN);
    await reloadApp(session[STAFF].page, STAFF);
    await reloadApp(session[LINH].page, LINH);
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText(
      "suất không hợp lệ vì giờ ngược hoặc chồng giờ",
    );
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Chưa có đề xuất");
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
  });
});

test("AC-10.14 người trùng giờ bị bỏ qua", async ({ browser }) => {
  // AC-10.14 / US-10 / ngoại lệ: người đứng đầu trùng giờ thì xét người kế, không dời lịch cũ.
  const date = await slotDate(3);
  await withSessions(browser, [STAFF, LINH, HUY, AN], async (session) => {
    // Suất Hà cùng giờ với suất Hùng 09:00. Linh ghi danh Hùng trước Huy.
    await addSlot(session[STAFF].page, SLOT.ha, date, "09:00", "09:30");
    await patientJoin(session[LINH].page, HUNG);
    await patientJoin(session[HUY].page, HUNG);
    // Linh giữ suất Hà cùng khung giờ.
    await book(session[LINH].page, HA, date, "09:00");
    await book(session[AN].page, HUNG, date, "09:00");
    // Nhân viên hủy suất Hùng.
    await staffCancel(session[STAFF].page, date, "09:00", HUNG);
    await reloadApp(session[LINH].page, LINH);
    await reloadApp(session[HUY].page, HUY);
    // Huy được mời. Linh vẫn còn lịch Hà và không có đề xuất.
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText("Đang mời");
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Chưa có đề xuất");
    await expect(
      session[LINH].page.locator("#myAppointments .rail-row").filter({ hasText: HA }).locator(".chip"),
    ).toHaveText("Chờ xác nhận");
  });
});

test("AC-10.15 người đang giữ đề xuất khác thì bị bỏ qua", async ({ browser }) => {
  // AC-10.15 / US-10 / ngoại lệ: không có hai đề xuất đang mở; người kế nhận suất sau.
  const date = await slotDate(3);
  await withSessions(browser, [STAFF, LINH, HUY, AN], async (session) => {
    await addSlot(session[STAFF].page, SLOT.hung, date, "11:00", "11:30");
    // Linh ghi trước nên nhận suất 09:00. Huy đứng sau.
    await patientJoin(session[LINH].page, HUNG);
    await patientJoin(session[HUY].page, HUNG);
    await book(session[AN].page, HUNG, date, "09:00");
    await book(session[AN].page, HUNG, date, "11:00");
    // Hủy suất 09:00 trước.
    await staffCancel(session[STAFF].page, date, "09:00", HUNG);
    await reloadApp(session[LINH].page, LINH);
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText(`09:00${DASH}09:30`);
    // Hủy suất 11:00. Linh đang giữ đề xuất nên không nhận thêm.
    await staffCancel(session[STAFF].page, date, "11:00", HUNG);
    await reloadApp(session[LINH].page, LINH);
    await reloadApp(session[HUY].page, HUY);
    await expect(session[LINH].page.locator("#patientWaitlistOffers article")).toHaveCount(1);
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText(`09:00${DASH}09:30`);
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).not.toContainText("11:00");
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText(`11:00${DASH}11:30`);
    await expect(session[HUY].page.locator("#patientWaitlistOffers")).toContainText("Đang mời");
  });
});

test("AC-10.17 đánh đổi đã chốt: suất đang mời vẫn giữ chỗ được", async ({ browser }) => {
  // AC-10.17 / US-10 / ngoại lệ theo decision.md: không kiểm Then gốc «khung giờ không còn».
  // Ca khẳng định đánh đổi phương án 2: HT-API-12 vẫn đặt được, đề xuất không đóng.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, AN, HUY], async (session) => {
    await patientJoin(session[LINH].page, MAI);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Đang mời");
    // Huy vẫn thấy Giữ chỗ và bấm giữ suất đang có đề xuất.
    await book(session[HUY].page, MAI, date, "10:30");
    await reloadApp(session[LINH].page, LINH);
    // Đề xuất của Linh vẫn đang mời, không hiện suất không còn dành cho đề xuất.
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Đang mời");
    await expect(session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Chấp nhận" })).toHaveCount(1);
    await expect(session[LINH].page.locator("#patientWaitlist")).not.toContainText("suất không còn dành cho đề xuất này");
    await expect(
      session[HUY].page.locator("#myAppointments .rail-row").filter({ hasText: MAI }).locator(".chip"),
    ).toHaveText("Chờ xác nhận");
  });
});

test("AC-10.18 dòng không gán mức vẫn được mời như Thường", async ({ browser }) => {
  // AC-10.18 / US-10 / đường khác: thiếu mức vẫn là Thường và vẫn nhận đề xuất.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, AN, STAFF], async (session) => {
    // Linh tự ghi danh, không bấm nút mức.
    await patientJoin(session[LINH].page, MAI);
    await expect(session[LINH].page.locator("#patientWaitlistEntries .rail-meta")).toContainText("Thường");
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    await reloadApp(session[LINH].page, LINH);
    await expect(session[STAFF].page.locator("#staffWaitlistEntries .rail-meta")).toHaveText("Thường");
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Đang mời");
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("Đã mời Trần Hà Linh");
  });
});

test("AC-11.1 không có người khớp thì hiện ghi chú và vẫn đặt được", async ({ browser }) => {
  // AC-11.1 / US-11 / đường chính: không có người chờ phù hợp, suất vẫn giữ chỗ được.
  const date = await slotDate(3);
  await withSessions(browser, [STAFF, AN, HUY], async (session) => {
    // Thêm suất Quân, không ai ghi danh.
    await addSlot(session[STAFF].page, SLOT.quan, date, "12:00", "12:30");
    await book(session[AN].page, QUAN, date, "12:00");
    await cancelMine(session[AN].page, QUAN);
    await reloadApp(session[STAFF].page, STAFF);
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText("không có người chờ phù hợp");
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Chưa có đề xuất");
    // Huy giữ chỗ bình thường.
    await book(session[HUY].page, QUAN, date, "12:00");
  });
});

test("AC-11.2 xét hết vì từ chối thì hiện ghi chú và vẫn đặt được", async ({ browser }) => {
  // AC-11.2 / US-11 / đường khác: đã xét hết, không ai nhận; người đã từ chối không nhận thêm.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, AN, STAFF, HUY], async (session) => {
    await patientJoin(session[LINH].page, MAI);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[LINH].page, LINH);
    // Linh từ chối, không còn ai trong tập.
    await session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Từ chối" }).click();
    await reloadApp(session[STAFF].page, STAFF);
    await reloadApp(session[LINH].page, LINH);
    await expect(session[STAFF].page.locator("#staffWaitlistMessages")).toContainText(
      "đã xét hết danh sách, không ai nhận",
    );
    await expect(
      session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Chấp nhận" }),
    ).toHaveCount(0);
    // Huy đặt được suất đó.
    await book(session[HUY].page, MAI, date, "10:30");
  });
});

test("AC-11.3 suất đang mời không hiện hai ghi chú của suất trống", async ({ browser }) => {
  // AC-11.3 / US-11 / ngoại lệ. Vế «không đặt được» đã bị decision.md bỏ.
  // Ca kiểm hai ghi chú không hiện, và đánh đổi: nút Giữ chỗ vẫn đặt được.
  const date = await slotDate(5);
  await withSessions(browser, [LINH, AN, STAFF, HUY], async (session) => {
    await patientJoin(session[LINH].page, MAI);
    await book(session[AN].page, MAI, date, "10:30");
    await cancelMine(session[AN].page, MAI);
    await reloadApp(session[STAFF].page, STAFF);
    await reloadApp(session[LINH].page, LINH);
    const notes = await visibleTexts(session[STAFF].page.locator("#staffWaitlistMessages .rail-meta"));
    // Không có hai câu của suất dành cho người đặt thường.
    expect(notes.some((text) => text.includes("không có người chờ phù hợp"))).toBe(false);
    expect(notes.some((text) => text.includes("đã xét hết danh sách, không ai nhận"))).toBe(false);
    await expect(session[STAFF].page.locator("#staffWaitlistOffers")).toContainText("Đang mời");
    // Huy vẫn bấm được Giữ chỗ. Đề xuất của Linh không đóng.
    await book(session[HUY].page, MAI, date, "10:30");
    await reloadApp(session[LINH].page, LINH);
    await expect(session[LINH].page.locator("#patientWaitlistOffers")).toContainText("Đang mời");
    await expect(session[LINH].page.locator("#patientWaitlistOffers").getByRole("button", { name: "Chấp nhận" })).toHaveCount(1);
  });
});
