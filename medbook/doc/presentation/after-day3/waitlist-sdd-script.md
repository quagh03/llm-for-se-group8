# Kịch bản Thuyết trình — Feature Waitlist (SDD & AI-assisted Workflow)

- **Slide đi kèm:** `medbook/doc/presentation/after-day3/waitlist-sdd-report.html` (10 slides)
- **Thời lượng dự kiến:** 10–12 phút trình bày + Q&A
- **Mục tiêu:** Trình bày rõ cách nhóm áp dụng **Spec-Driven Development (SDD)** kết hợp **AI-assisted Workflow** xuyên suốt `WB-1` → `WB-3` để hoàn thiện feature Waitlist mà không làm hỏng hệ thống MedBook đang chạy.

---

## Slide 01 — Trang bìa & Chỉ số tổng kết (~45 giây)

> **Lời nói:**
> Chào thầy/cô và mọi người. Hôm nay nhóm em trình bày báo cáo tổng kết quá trình triển khai feature **Waitlist** trên hệ thống **MedBook** bằng phương pháp **Spec-Driven Development (SDD)** kết hợp **AI-assisted Workflow**, đi xuyên suốt từ `WB-1` đến `WB-3`.
>
> Trước khi đi vào chi tiết quy trình, đây là 4 con số kết quả thực tế của repo hiện tại:
> - **34 trên 34 tasks** đã hoàn thành và đạt Gate bàn giao `PASS`, gồm 19 task hiện thực (`T01–T19`) và 15 task kiểm thử (`T20–T34`).
> - **104 case(s) `npm test` và 40 case(s) `npm run test:e2e`** đều pass trên PostgreSQL 16 thật: 14 test cũ, 90 test mới, và 40 case(s) Playwright bấm trên màn. `npm run lint` vẫn 0 lỗi.
> - Bổ sung **7 REST endpoints mới**, trong khi giữ nguyên 100% hợp đồng của **16 endpoint cũ**.
> - Và **0 thư viện runtime mới** — nhóm giữ đúng ràng buộc chỉ dùng `express` và `pg`. `@playwright/test` chỉ là devDependency, không thêm cron hay background worker.
>
> *[Chuyển sang Slide 02]*

---

## Slide 02 — Tổng quan Feature & Phạm vi WB-1 → WB-3 (~1 phút)

> **Lời nói:**
> Về bài toán nghiệp vụ, MedBook hiện tại mới chỉ cho đặt và hủy lịch cơ bản. Khi có bệnh nhân hủy lịch, slot trở về `available` nhưng nhân viên phải gọi điện thủ công cho từng người trong danh sách chờ. Feature Waitlist giải quyết việc tự động xếp hàng, chọn người phù hợp và gửi đề xuất trong ứng dụng.
>
> Phạm vi công việc được chia mạch lạc qua 3 workbook:
> - Ở **WB-1**, nhóm không đụng vào code mà tập trung phân tích điểm đứt gãy ngữ cảnh (Context Drift) khi nhiều vai trò dùng AI độc lập, từ đó chốt 3 thông tin xuyên suốt, ranh giới HITL/HOTL và đóng gói thành quy trình chuẩn tại `specs/process/quy-trinh.md`.
> - Ở **WB-2**, nhóm đi qua Phase A và Phase B: làm rõ 57 câu hỏi (`Q01–Q57`) thành 39 luật `WL-BR`, viết 16 User Stories và 83 Acceptance Criteria, review 15 findings, chốt 11 story Must cho MVP, sau đó thiết kế kiến trúc và 7 API mới.
> - Ở **WB-3**, nhóm phân rã 11 story Must thành 34 task độc lập, triển khai từng task một theo chu trình `C2–C7`, kiểm thử tích hợp trên PostgreSQL 16, rồi bổ sung bước D6 kiểm thử e2e trên trình duyệt.
>
> Về phạm vi MVP, 11 story Must (`US-01` đến `US-11`) đã khép kín vòng đời danh sách chờ: ghi danh, gỡ dòng, gán mức Khẩn/Ưu tiên/Thường, tự động mời 1 người khi hủy lịch còn ít nhất 30 phút theo giờ UTC+7 với hạn 15 phút, chấp nhận tạo lịch `booked` hoặc từ chối/quá hạn thì chuyển người kế tiếp. 5 story còn lại (`US-12` đến `US-16`) được chủ động giữ ngoài MVP.
>
> *[Chuyển sang Slide 03]*

---

## Slide 03 — Kiến trúc Tổng thể đã Triển khai (Phương án 2) (~1 phút 15 giây)

> **Lời nói:**
> Đây là kiến trúc thực tế mà nhóm đã triển khai theo **Phương án 2**, giữ nguyên cấu trúc phân lớp của MedBook.
>
> Điểm quan trọng nhất trên sơ đồ là phần màu xám ở phía trên — tức 16 endpoint cũ, `appointmentService.js`, `slotService.js` và 6 bảng hiện hữu — được **giữ nguyên hoàn toàn**, không sửa thân hàm hủy hay đặt lịch.
>
> Toàn bộ nghiệp vụ mới nằm ở nhánh phía dưới:
> - Ở tầng giao diện, `patient.js` và `staff.js` bổ sung vùng xem Waitlist. Riêng luồng hủy lịch chạy theo cơ chế 2 bước: sau khi gọi `HT-API-16` để hủy và commit xong, view mới gọi bước thứ 2 là `POST /api/waitlist/activations` (có retry đúng 1 lần nếu lỗi).
> - Ở tầng backend, 7 endpoint mới đi qua `demoAuth`, gọi vào `waitlistService.js` (818 dòng) và `waitlistRepository.js` (376 dòng) với 100% SQL tham số hóa. Nhóm tuân thủ tuyệt đối nguyên tắc cấm service gọi service.
> - Ở tầng cơ sở dữ liệu, `migrate.js` bổ sung 3 bảng mới (`waitlist_entries`, `waitlist_offers`, `waitlist_messages`) cùng 4 partial unique indexes.
>
> Ba cơ chế bảo vệ chính của kiến trúc này là: khóa dòng `FOR UPDATE` theo đúng một thứ tự `slots` → `appointments` để chống xung đột; kiểm tra quá hạn đồng bộ ngay trong 5 request đụng đề xuất thay vì dùng cron nền; và lọc bỏ hoàn toàn `patientPhone`, mật khẩu cùng câu lỗi PostgreSQL trước khi trả về client.
>
> *[Chuyển sang Slide 04]*

---

## Slide 04 — Sơ đồ Pipeline SDD + AI Workflow (Trọng tâm) (~1 phút 15 giây)

> **Lời nói:**
> Phần trọng tâm của báo cáo là cách nhóm vận hành **Spec-Driven Development** cùng AI.
>
> Nhìn vào sơ đồ phía trên, mỗi bước trong `quy-trinh.md` đều chạy theo đúng một đơn vị kỷ luật 4 chặng:
> 1. **Input đã khóa:** Chỉ nạp ràng buộc I–VIII, hiện trạng hệ thống và các file đã `Đã chốt` của bước trước, tuyệt đối không ném cả repo vào prompt để tránh loãng ngữ cảnh.
> 2. **AI Process:** Mỗi prompt chỉ đóng đúng 1 vai trò và làm đúng 1 bước, xuất ra file mang dòng đầu `Trạng thái: Nháp`. Chỗ nào thiếu nguồn thì bắt buộc ghi `Cần xác nhận`, cấm tự suy diễn.
> 3. **Human Gate:** Kỹ sư kiểm tra theo checklist Verify, điền các quyết định còn trống và trực tiếp đổi trạng thái sang `Đã chốt`. AI không được tự ghi `Đã chốt` hay tự nhảy sang bước tiếp theo.
> 4. **Output Artifacts:** File đã chốt trở thành đầu vào tin cậy cho bước kế tiếp. Nếu phát hiện lệch tài liệu ở bất kỳ bước nào, quy trình bắt buộc quay lại sửa đúng file nguồn trước khi đi tiếp.
>
> Sơ đồ phía dưới cho thấy 4 Phase đã vận hành: **Phase A** chốt yêu cầu, **Phase B** chốt thiết kế, **Phase C** hiện thực 34 tasks, và **Phase D** kiểm thử. Trong Phase D, `D2` chỉ chạy `npm test`. Bước **D6** mới bổ sung 40 case(s) Playwright. `D3` và `D4` đã chốt trước D6, nên kết luận sẵn sàng vẫn đứng trên 104 case(s) tích hợp. Báo cáo D6 hiện là `Đã chốt`. Phase E chưa mở.
>
> *[Chuyển sang Slide 05]*

---

## Slide 05 — Phân rã Step-by-Step: Phase A & Phase B (~1 phút)

> **Lời nói:**
> Đi vào chi tiết từng bước của **Phase A** và **Phase B**, mọi artifact đều được lưu tường minh trong `medbook/specs/features/waitlist/`:
> - Tại `A1–A2`, file đính kèm là `brief.md` trỏ `context/yeu-cau-chuc-nang-moi.md`, `10-nguyen-tac-va-rang-buoc.md`, và baseline `01-pham-vi-va-boi-canh.md`, `02-quy-tac-nghiep-vu.md` (HT-BR), `08-khoang-trong.md` (HT-GAP). A2 thêm hai file A1 đã chốt. Từ đó AI tách 8 điểm lệch (`L1–L8`) và đặt 57 câu `Q01–Q57`. Con người trả lời để thành 39 luật `WL-BR`.
> - Tại `A3–A4`, AI sinh 16 User Stories và 83 Acceptance Criteria theo chuẩn Given–When–Then.
> - Tại `A5–A6`, AI đóng vai reviewer độc lập chỉ ra 15 findings (`RV01–RV15`) và đề xuất MoSCoW; con người chốt từng finding và khóa 11 story Must.
> - Sang Phase B, từ `B1` đến `B3`, AI phân tích tác động, đưa ra 3 phương án kiến trúc khác nhau, chấm điểm ở lượt 1 rồi tự phản biện ở lượt 2. Trên cơ sở đó, con người chốt **Phương án 2** trong `decision.md`.
> - Cuối cùng ở `B4–B6`, nhóm hoàn thiện `blueprint.md`, hợp đồng 7 endpoint trong `api.md`, đánh giá rủi ro `SR01–SR11` và bảng truy vết `traceability.md` trước khi mở Phase C.
>
> *[Chuyển sang Slide 06]*

---

## Slide 06 — Phân rã Step-by-Step: Phase C & Phase D (~1 phút)

> **Lời nói:**
> Sang **Phase C** và **Phase D**, nguyên tắc là **một lượt làm việc chỉ hiện thực một task**, không gộp nhiều task vào cùng một lượt sinh code:
> - Tại `C1–C2`, C1 đính hồ sơ yêu cầu và thiết kế đã chốt (`prioritized-backlog`, `decision`, `blueprint`, `api`, `traceability`) cùng `10-nguyen-tac-va-rang-buoc.md`. C2 đính task người chọn trong `task-plan.md`, baseline `01/02/08`, `doc/data-model.md`, `doc/backend-flows.md`, `doc/adr/`, và mã task đụng. Nhóm chia 34 task theo lớp dữ liệu → service → route → giao diện → kiểm thử, mỗi task một `development-context.md`.
> - Tại `C3`, AI sinh mã nguồn cho `T01–T19` gồm `src/db/migrate.js`, `waitlistRepository.js`, `waitlistService.js`, `waitlist.routes.js`, cập nhật `server.js` và các file giao diện trong `public/`.
> - Tại `C4`, nhóm viết và chạy test cho schema (`waitlist-schema.test.js`) cùng 15 file test tích hợp/HTTP trong `tests/`.
> - Tại `C5–C6`, lượt review tách riêng khỏi lượt sửa mã: AI liệt kê issue, con người duyệt issue nào cần sửa rồi mới chạy `C6` và chạy lại toàn bộ test.
> - Tại `C7`, tất cả 34/34 task đều có `handoff.md` tổng hợp bằng chứng theo 6 tiêu chí và đạt `PASS`.
> - Sang **Phase D**, `D1` chọn loại kiểm thử và `D2` chạy hợp đồng HTTP cùng tích hợp: `npm test` 104/104. Case(s) e2e không thuộc D2.
> - **D6** là bước mới, đứng sau D2 và trước D3. Mỗi AC được phân thành ba lối: bấm trên trình duyệt, giữ test đã có, hoặc bỏ qua vì story ngoài phạm vi. Case(s) Playwright đăng nhập qua form; hai vai thì hai phiên trình duyệt. `npm run test:e2e` chạy một luồng Chromium, 40 pass và 0 fail. Báo cáo `04-quality/vong-t02-t34/e2e-execution-report.md` đã `Đã chốt`.
> - `D3` và `D4` đã chốt trước khi có D6. Kết luận vẫn là **sẵn sàng với rủi ro đã biết** trên bộ `npm test`. Báo cáo D6 đã `Đã chốt`, nên lượt D3 kế tính 40 case(s) e2e vào bằng chứng.
>
> *[Chuyển sang Slide 07]*

---

## Slide 07 — Vai trò Con người: Phân định HITL vs HOTL (~1 phút)

> **Lời nói:**
> Để không rơi vào hai thái cực là «giao hết cho AI» hoặc «làm thủ công hoàn toàn», nhóm phân định rõ **HITL (Human-in-the-Loop)** và **HOTL (Human-on-the-Loop)** dựa trên 3 tiêu chí từ `WB-1`: rủi ro thấp, khôi phục được, và có kiểm soát chất lượng độc lập.
>
> Nhìn vào bản đồ 24 bước phía trên, Phase D nay có thêm `D6*`:
> - Toàn bộ Phase A và Phase B giữ ở **HITL**, vì mọi quyết định ở đây đều thay đổi luật nghiệp vụ hoặc ranh giới kiến trúc.
> - Ba hoạt động luôn là **HITL**: chốt quy tắc nghiệp vụ & AC; phê duyệt kiến trúc chạm luồng lõi; và đọc diff, đóng bug, duyệt bàn giao.
> - Ba hoạt động chuyển sang **HOTL**: chạy lại `npm test`, `npm run test:e2e` và `npm run lint` sau khi case(s) đã duyệt; để AI quét cảnh báo review theo 8 nguyên tắc cố định; và sinh bản nháp boilerplate/tài liệu từ spec đã khóa.
>
> Riêng ở `C4`, `D2` và `D6`, việc thiết kế case(s) mới vẫn là HITL để mỗi case(s) trỏ về một AC. Sau khi case(s) đã duyệt, chạy lại suite mới là HOTL. Sinh lại D6 không ghi đè case(s) đã có bước bấm.
>
> *[Chuyển sang Slide 08]*

---

## Slide 08 — Bốn Quyết định Kỹ thuật Con người Can thiệp (~1 phút 15 giây)

> **Lời nói:**
> Slide này tổng hợp 4 tình huống thực tế mà con người đã trực tiếp can thiệp hoặc điều chỉnh hướng đi của AI, tất cả đều có vết trong hồ sơ dự án:
>
> 1. **Đảo khuyến nghị kiến trúc ở B3 (`decision.md`):** Ở lượt chấm điểm đầu, AI khuyến nghị Phương án 1 (390 điểm so với 375 của PA2). Tuy nhiên sau lượt phản biện độc lập chỉ ra việc nhét giao dịch thứ hai vào `cancelAppointment` có thể làm đổi mã HTTP của `HT-API-16` và ảnh hưởng 14 test cũ, nhóm đã bác khuyến nghị này và chọn **Phương án 2**. Kết quả là toàn bộ thân hàm cũ giữ nguyên từng dòng.
> 2. **Chặn background worker & khóa giờ UTC+7 (`RV03`, `RV12`):** Thay vì để AI thêm `setInterval` hay cron, nhóm chốt kiểm tra quá hạn đồng bộ ngay trong 5 request đụng đề xuất, đồng thời khóa quy ước so giờ tường Việt Nam UTC+7 để tránh lệch 7 giờ với PostgreSQL đang chạy UTC.
> 3. **Khắc phục lỗ hổng Rollback, Retry & CHECK NULL (`SR01`, `SR07`, `T01`):** Khi chấp nhận thua tranh chấp slot, nhóm tách lệnh đóng offer thua sang giao dịch mới sau rollback để không bị rollback nuốt mất; thêm cơ chế retry đúng 1 lần ở view khi bước kích hoạt lỗi; và sửa lỗi PostgreSQL bỏ qua `CHECK` khi `closed_reason` là `NULL` phát hiện ngay khi chạy test `T01`.
> 4. **Chặn Context Drift từ đề bài (`HT-GAP`):** Đề bài nhắc tới vai Admin, đổi lịch, SMS/Email nhưng code thật không có. Nhóm tách toàn bộ sang mục lệch `L1–L8` để AI không tự bịa tính năng thừa hay đòi đổi xác thực demo sang JWT.
>
> *[Chuyển sang Slide 09]*

---

## Slide 09 — Kết quả Đối chiếu AC & Tình trạng Kiểm thử (~1 phút)

> **Lời nói:**
> Về kết quả kiểm chứng, báo cáo chất lượng trong `04-quality/` ghi nhận:
> - **104/104 case(s) `npm test`** pass với `--test-concurrency=1` trên PostgreSQL 16 thật: 14 test cũ, 22 test schema/concurrency và 68 test tích hợp/HTTP.
> - **40/40 case(s) Playwright** pass với `npm run test:e2e`, một luồng Chromium, cùng `DATABASE_URL`. Mỗi case(s) e2e reset dữ liệu trước khi bấm.
> - **14/14 test cũ trong `tests/api.test.js` pass nguyên vẹn**, `0 defect mở` trên bộ đó, và `npm run lint` thoát mã 0.
>
> Bảng bên trái đối chiếu `AC-01` đến `AC-11` với file test. Kết luận D4 vẫn là **sẵn sàng với rủi ro đã biết**, vì D3 và D4 đã chốt trước D6:
> - Đánh đổi `AC-10.17` / `WL-BR-28`: suất đang có đề xuất `open` vẫn `available` và `HT-API-12` vẫn trả 201. Case(s) HTTP và case(s) e2e đều khóa đúng đánh đổi này: người khác vẫn bấm được «Giữ chỗ», đề xuất không đóng.
> - `AC-10.10` không lên trình duyệt vì form chỉ có trực tiếp và online. Ràng buộc `CHECK` của DB cũng chặn giá trị lạ. Case(s) này giữ ở `npm test`.
> - D6 phân ba lối. 40 Then nhìn thấy trên màn thì bấm, gồm Gỡ, Chấp nhận và Từ chối. Đồng thời, đúng một thời điểm hết hạn, và payload form không tạo được thì giữ test C4 hoặc D2. `US-12` đến `US-16` bỏ qua.
>
> *[Chuyển sang Slide 10]*

---

## Slide 10 — Bài học Rút ra (Key Takeaways) (~45 giây)

> **Lời nói:**
> Khép lại báo cáo, đây là 4 bài học thực tế mà nhóm rút ra để áp dụng cho các feature tiếp theo:
> 1. **Khóa Spec bằng trạng thái `Đã chốt` và chia nhỏ task** là cách hiệu quả nhất để triệt tiêu Context Drift; không giao cả feature trong một prompt.
> 2. **Tách riêng lượt phản biện độc lập** trước khi chốt kiến trúc giúp lộ ra các giả định ẩn trong bảng điểm của AI, như cách nhóm đã chuyển từ PA1 sang PA2.
> 3. **Kiểm thử phải truy về AC và chạy trên hạ tầng thật.** Lỗi `CHECK NULL` và tranh chấp đồng thời chỉ lộ trên PostgreSQL 16. Then nhìn thấy trên màn thì kiểm bằng Playwright; ràng buộc dữ liệu và hai thao tác cùng lúc vẫn nằm ở `npm test`.
> 4. **Phân định rạch ròi HITL và HOTL** giúp tận dụng tốc độ sinh code và sinh test của AI nhưng vẫn giữ quyền kiểm soát ở các Gate. Phân lối AC của D6 là HITL. Báo cáo D6 đã `Đã chốt`; chạy lại suite là HOTL.
>
> Hướng đi tiếp theo: D6 đã `Đã chốt`, lượt D3 kế tính 40 case(s) e2e vào bằng chứng. Hai story Should (`US-12`, `US-16`) vào vòng SDD kế tiếp. Phase E vẫn đóng.
>
> Cảm ơn thầy/cô và mọi người đã lắng nghe. Em xin mời các câu hỏi ạ.

---

## Phụ lục — Gợi ý trả lời nhanh Q&A

| Câu hỏi có thể gặp | Hướng trả lời ngắn gọn, bám số liệu |
| --- | --- |
| **Tại sao không chọn Phương án 1 dù AI chấm 390 > 375?** | Vì PA1 mở giao dịch thứ 2 ngay trong `cancelAppointment` (đường trả response của `HT-API-16`). Nếu giao dịch thứ 2 lỗi thì có nguy cơ đổi mã HTTP của endpoint cũ, ảnh hưởng 14 test cũ và không có cách gọi lại sau khi lịch đã `cancelled`. PA2 giữ nguyên thân hàm cũ và tách `POST /api/waitlist/activations` để retry độc lập. |
| **Không có cron/worker thì xử lý quá hạn 15 phút thế nào?** | Dùng cơ chế kiểm tra đồng bộ (lazy evaluation) ngay trong 5 request đụng đề xuất (`GET /my-waitlist`, `GET /waitlist`, `respond`, `remove`, `activations`). Đề xuất quá hạn sẽ chuyển `expired` và mời người kế ngay trong request đó, giữ đúng ràng buộc chỉ dùng `express` và `pg`. |
| **Làm sao đảm bảo 2 người chấp nhận cùng 1 slot không bị tạo 2 lịch?** | Kết hợp 2 lớp theo Nguyên tắc V: khóa dòng `FOR UPDATE` theo đúng một thứ tự `slots` → `appointments` trong giao dịch, và chỉ mục duy nhất `one_active_appointment_per_slot` ở PostgreSQL làm lớp chặn cuối. Người thua sẽ rollback rồi mở giao dịch mới để đóng offer sang `closed` (`SR01`). |
| **Tại sao trong `package.json` có `--test-concurrency=1`?** | Vì toàn bộ 17 file test (1 file cũ + 16 file waitlist) cùng dùng chung một database test và đều chạy `TRUNCATE ... CASCADE` khi khởi tạo dữ liệu mẫu. Chạy tuần tự từng file giúp tránh xóa dữ liệu chéo nhau, trong khi các case(s) đồng thời bên trong từng file (như 2 request song song) vẫn chạy song song bình thường. `npm run test:e2e` cũng một luồng và reset cùng DB đó trước mỗi case(s). |
| **Tại sao không đưa hết 83 AC lên Playwright?** | D6 chỉ bấm Then nhìn thấy trên màn của `US-01`…`US-11`: 40 case(s) e2e. Đồng thời, đúng một thời điểm hết hạn, và payload form không tạo được thì giữ ở C4 hoặc D2. `US-12`…`US-16` bỏ qua. D6 không thay bộ `npm test`. |
| **Playwright có phá ràng buộc 0 thư viện runtime không?** | Không. `@playwright/test` chỉ là devDependency. Runtime vẫn là `express` và `pg`. Không thêm cron hay worker. |
| **D6 đã chốt, sao D3 chưa tính 40 case(s) e2e?** | Vì `D3` và `D4` đã chốt trước khi có D6. Báo cáo D6 hiện là `Đã chốt`. Lượt D3 kế tính 40 case(s) e2e vào bằng chứng. |
