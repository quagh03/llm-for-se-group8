Trạng thái: Đã chốt

# Vòng T02 … T34 — Đánh giá sẵn sàng

> **Bước:** D4 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người dẫn kiểm thử

Vòng T01 giữ đánh giá riêng tại `04-quality/qa-assessment.md`. File này không sửa file đó.

| ID | Đã xác minh | Bằng chứng | Rủi ro hoặc hạn chế còn lại |
| --- | --- | --- | --- |
| AC-01.1 … AC-01.6 | Rồi | waitlist-patient-entry.test.js | Hai ghi trong cùng giây có thể cùng chuỗi `recordedAt` tới giây |
| AC-02.1 … AC-02.3 | Rồi | waitlist-patient-remove.test.js | |
| AC-03.1 … AC-03.5 | Rồi | waitlist-patient-view.test.js và một lượt bấm trên http://localhost:4311 | Câu chữ vẫn khóa bằng source. Ghi danh thấy toast «Đã ghi danh» và nút «Gỡ». Nút Gỡ không bấm được trong lượt này vì công cụ chặn thao tác gỡ. |
| AC-04.1 … AC-04.9 | Rồi | waitlist-accept.test.js | |
| AC-05.1 … AC-05.4 | Rồi | waitlist-decline.test.js | Mốc đúng bằng `expires_at` được thử bằng hạn còn 2 giây, không đóng băng đồng hồ |
| AC-06.1 … AC-06.5 | Rồi | waitlist-staff-entry.test.js | |
| AC-07.1 … AC-07.3 | Rồi | waitlist-staff-remove.test.js | |
| AC-08.1 … AC-08.3 | Rồi | waitlist-priority.test.js | |
| AC-09.1 … AC-09.4 | Rồi | waitlist-staff-view.test.js và một lượt xem trên http://localhost:4311 | Nhân viên Mai thấy nav «Danh sách chờ», dòng «Thường» và ba nút Khẩn / Ưu tiên / Thường. |
| AC-10.1 … AC-10.4, AC-10.18 | Rồi | waitlist-first-offer.test.js | Vế «không đặt được» không thuộc các ca này |
| AC-10.5, AC-10.6 | Rồi | waitlist-expiry.test.js | Quá hạn dựng bằng SQL, không có việc nền |
| AC-10.7 … AC-10.9, AC-10.11, AC-10.13 | Rồi | waitlist-no-offer.test.js | |
| AC-10.10 | Chưa kiểm bằng HTTP | CHECK `appointments.type` từ chối `sms`. Nhánh service có mặt. | Không nới CHECK |
| AC-10.12, AC-10.14 … AC-10.16 | Rồi | waitlist-skip.test.js | |
| AC-10.17 | Rồi, theo đánh đổi | waitlist-tradeoff.test.js | Suất đang mời vẫn đặt được. Không phải Then gốc |
| AC-11.1 … AC-11.3 | Rồi | waitlist-ordinary-slot.test.js | Vế chặn đặt của AC-11.3 lấy kết quả T33 |
| HT-API-01 … HT-API-16 | Rồi ở mức không vỡ | 14 ca api.test.js pass | Không sửa các route đó |
| WL-BR-28 | Không thực thi | Task-plan mục Ngoài task | Đánh đổi đã nhận |

## Đề xuất

Sẵn sàng với rủi ro đã biết.

Căn cứ: mọi handoff T02 … T34 là PASS; `npm test` 104 pass, 0 fail; không có lỗi mở ở D3. Sau khi chốt câu này, một lượt trình duyệt đã chạy: bệnh nhân An ghi danh bác sĩ 6 và thấy dòng cùng nút «Gỡ»; nhân viên Mai thấy danh sách với mức «Thường». Rủi ro giữ lại: chưa bấm Gỡ, Chấp nhận, Từ chối trên trình duyệt; AC-10.10 chưa đi bằng HTTP; suất đang mời vẫn đặt được theo đánh đổi đã chốt; US-12 … US-16 chưa làm.

Đây không phải phát hành ra ngoài bài tập. Pha E chưa mở.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Mỗi tiêu chí trong phạm vi có trạng thái và bằng chứng, hoặc được ghi là chưa kiểm.
- [x] Rủi ro khớp báo cáo phân tích.
- [x] Quyết định dưới đây là quyết định cuối của vòng T02 … T34.

**Người quyết:** Sẵn sàng với rủi ro đã biết. Không quay lại pha C. Không gọi là đã phát hành. US-12 … US-16 vẫn ngoài phạm vi.
