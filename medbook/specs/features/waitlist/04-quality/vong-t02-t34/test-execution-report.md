Trạng thái: Đã chốt

# Vòng T02 … T34 — Thực hiện kiểm thử

> **Bước:** D2 · **Chức năng:** waitlist · **Ngày:** 2026-12-09

Loại đã chọn ở D1: hợp đồng HTTP và tích hợp trên `postgres://medbook:medbook@localhost:55432/medbook`.

Lệnh: `npm test`. Kết quả lần cuối: 104 pass, 0 fail. `npm run lint` thoát mã 0.

| Ca | Kết quả | Tiêu chí |
| --- | --- | --- |
| tests/waitlist-patient-entry.test.js | Pass | AC-01.1 … AC-01.6 |
| tests/waitlist-staff-entry.test.js | Pass | AC-06.1 … AC-06.5 |
| tests/waitlist-patient-remove.test.js | Pass | AC-02.1 … AC-02.3 |
| tests/waitlist-staff-remove.test.js | Pass | AC-07.1 … AC-07.3 |
| tests/waitlist-priority.test.js | Pass | AC-08.1 … AC-08.3 |
| tests/waitlist-patient-view.test.js | Pass | AC-03.1 … AC-03.5 |
| tests/waitlist-staff-view.test.js | Pass | AC-09.1 … AC-09.4 |
| tests/waitlist-accept.test.js | Pass | AC-04.1 … AC-04.9 |
| tests/waitlist-decline.test.js | Pass | AC-05.1 … AC-05.4 |
| tests/waitlist-first-offer.test.js | Pass | AC-10.1, AC-10.2, AC-10.3, AC-10.4, AC-10.18 |
| tests/waitlist-expiry.test.js | Pass | AC-10.5, AC-10.6 |
| tests/waitlist-no-offer.test.js | Pass | AC-10.7 … AC-10.11, AC-10.13 |
| tests/waitlist-skip.test.js | Pass | AC-10.12, AC-10.14, AC-10.15, AC-10.16 |
| tests/waitlist-tradeoff.test.js | Pass | AC-10.17 |
| tests/waitlist-ordinary-slot.test.js | Pass | AC-11.1, AC-11.2, AC-11.3 |
| tests/api.test.js | Pass | Hợp đồng cũ không vỡ |
| tests/waitlist-schema.test.js | Pass | T01 vẫn đạt trong cùng lệnh |

Không có ca Fail.

## Chưa kiểm

Không bấm trên trình duyệt. AC-10.10 không tạo được `type` lạ. Không có request ghi `not_delivered`; ca AC-03.2 cập nhật dòng tin sẵn có.

## Duyệt

Người phân tích, 2026-12-09. Đã chạy `npm test` trong phiên này, không chỉ nhận báo cáo. **Quyết định:** chốt D2.
