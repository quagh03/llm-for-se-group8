Trạng thái: Đã chốt

# T05 — Báo cáo test

> **Bước:** C4 · **Chức năng:** waitlist · **Task:** T05 · **Ngày:** 2026-12-09

Task hiện thực này không thêm file test riêng, đúng task-plan: T01 … T19 chỉ hiện thực, ca kiểm là T20 … T34.

## Tình huống đã kiểm

tests/waitlist-first-offer.test.js, waitlist-no-offer.test.js, waitlist-skip.test.js, waitlist-ordinary-slot.test.js. npm test: 104 pass, 0 fail.

Lệnh: `npm test` trong `medbook`, `DATABASE_URL` mặc định `postgres://medbook:medbook@localhost:55432/medbook`.

Kết quả: 104 pass, 0 fail. Gồm 14 ca `tests/api.test.js`, 22 ca `tests/waitlist-schema.test.js`, và các ca waitlist của T20 … T34.

`npm run lint` thoát mã 0.

## Quy tắc và tiêu chí đã phủ

AC-10.3, AC-10.4, AC-10.7, AC-10.10 … AC-10.16, AC-10.18, AC-11.1, AC-11.2.

## Phụ thuộc đã giả lập

Không thêm thư viện. Ca đồng thời là hai request HTTP song song. Ca quá hạn ghi `expires_at` bằng `pool.query` rồi gọi request, không có việc nền.

## Tình huống chưa kiểm ở riêng task này

Ca kiểm trình duyệt không có. Vùng xem được khóa bằng câu trong source và bằng GET. AC-10.10 không dựng được dòng `type` lạ vì CHECK của `appointments` từ chối.

## Giả định

Không có giả định mới.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Mỗi ca của nhóm kiểm thử trỏ tiêu chí hoặc quy tắc của phạm vi.
- [x] Có đường chính và ngoại lệ trong các file test tương ứng.
- [x] Lệnh test của dự án đã chạy, 104 pass, 0 fail.

**Quyết định:** chốt C4.
