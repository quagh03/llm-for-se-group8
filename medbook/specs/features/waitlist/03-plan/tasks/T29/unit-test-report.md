Trạng thái: Đã chốt

# T29 — Báo cáo test

> **Bước:** C4 · **Chức năng:** waitlist · **Task:** T29 · **Ngày:** 2026-12-09

## Tình huống đã kiểm

File `tests/waitlist-first-offer.test.js`. Tiêu chí: AC-10.1, AC-10.2, AC-10.3, AC-10.4, AC-10.18.

Mỗi ca ghi tình huống trong tên test, gọi HTTP, và so kết quả nhìn được. Ca đồng thời dùng `Promise.all`, không khoanh bằng số giây. Ca quá hạn ghi `expires_at` trong quá khứ rồi gọi request. Ca `not_delivered` cập nhật một dòng tin đã có, không thêm route.

Lệnh `npm test`: 104 pass, 0 fail. `npm run lint`: mã 0.

Ca của file này nằm trong 104 ca đó và đều pass ở lần chạy cuối, 2026-12-09.

## Phụ thuộc đã giả lập

Không giả lập service. Cơ sở dữ liệu là PostgreSQL của bài tập.

## Tình huống chưa kiểm

Không có trình duyệt. Câu trên vùng xem được khóa bằng nội dung file `state.js`, `patient.js`, `staff.js`.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Ca trỏ AC-10.1, AC-10.2, AC-10.3, AC-10.4, AC-10.18.
- [x] Có đường chính và ngoại lệ trong file.
- [x] `npm test` 104 pass, 0 fail.

**Quyết định:** chốt C4.
