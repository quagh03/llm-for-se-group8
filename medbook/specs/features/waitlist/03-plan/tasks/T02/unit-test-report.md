Trạng thái: Đã chốt

# T02 — Báo cáo test

> **Bước:** C4 · **Chức năng:** waitlist · **Task:** T02 · **Ngày:** 2026-12-09

Task hiện thực này không thêm file test riêng, đúng task-plan: T01 … T19 chỉ hiện thực, ca kiểm là T20 … T34.

## Tình huống đã kiểm

Không thêm file test ở T02, đúng nguyên tắc VIII. Câu SQL được các ca T20–T34 gọi qua HTTP. npm test: 104 pass, 0 fail.

Lệnh: `npm test` trong `medbook`, `DATABASE_URL` mặc định `postgres://medbook:medbook@localhost:55432/medbook`.

Kết quả: 104 pass, 0 fail. Gồm 14 ca `tests/api.test.js`, 22 ca `tests/waitlist-schema.test.js`, và các ca waitlist của T20 … T34.

`npm run lint` thoát mã 0.

## Quy tắc và tiêu chí đã phủ

Nền SQL cho AC-04, AC-05, AC-10.5 và SR04. Bốn chỉ mục T01 không bị nới.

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
