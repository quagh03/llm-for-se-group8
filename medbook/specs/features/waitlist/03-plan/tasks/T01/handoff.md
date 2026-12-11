Trạng thái: Đã chốt

# T01 — Cửa bàn giao

> **Bước:** C7 · **Chức năng:** waitlist · **Task:** T01 · **Ngày:** 2026-12-09
> **Vai:** Người dẫn kỹ thuật
> **Nguồn:** `task-plan.md`, `development-context.md`, `coding-log.md`, `unit-test-report.md`, `review-report.md`

Chỉ xét T01. T02 trở đi không nằm trong cửa này.

| # | Tiêu chí | Kết luận | Bằng chứng |
| --- | --- | --- | --- |
| 1 | Đúng phạm vi task đã chọn | Đạt | Sản phẩm thêm vào `src/db/migrate.js`: ba bảng, bốn chỉ mục. `seed.js`, endpoint, service, giao diện không đổi. File test và một cờ của lệnh test là phần kiểm tra, đã ghi lý do trong `unit-test-report.md`. |
| 2 | Quy tắc và tiêu chí liên quan đã được thực thi | Đạt | DDL trong `src/db/migrate.js`. Ca trong `tests/waitlist-schema.test.js` thấy từ chối lần ghi thứ hai, chấp nhận dòng `removed`, từ chối `closed` thiếu lý do, lưu mức ngoài ba giá trị, lưu `past_start`. |
| 3 | Test đã chạy và đạt | Đạt | `npm test` trên `postgres://medbook:medbook@localhost:55432/medbook`: 36 pass, 0 fail. Gồm 14 test cũ và 22 ca schema. `npm run lint` thoát mã 0. |
| 4 | Review đã xong | Đạt | `review-report.md` đã chốt. Lượt review không sửa mã. |
| 5 | Không còn issue Critical chưa xử lý | Đạt | Review không lập issue. Lỗ CHECK null được sửa trong C4, trước review, và ca tương ứng đã pass. |
| 6 | Giả định, hạn chế, và rủi ro còn lại đã ghi | Đạt | Không còn giả định mở. Hạn chế nằm ở mục dưới và trong báo cáo test. |

## Hạn chế còn lại

Chưa có câu tiếng Việt khi một chỉ mục bị vi phạm. Chưa có route nào ghi ba bảng, nên middleware chưa có dịp lộ lỗi SQL của waitlist. Việc đó thuộc task service, không chặn cửa của T01.

`reset: true` xóa dòng chờ. Lời 7 đã chấp nhận. Ca test đã thấy việc đó.

`create table if not exists` không chữa một bảng đã tạo bởi bản SQL khác. Bản được chốt là bản có `closed_reason is not null`.

Ca đồng thời là hai câu SQL song song, chưa phải hai request HTTP.

## Đề xuất

PASS — sẵn sàng cho kiểm thử của đúng phần schema này.

Task khác không bị kéo vào đề xuất.

## Duyệt

Người phân tích, 2026-12-09.

Mỗi dòng trên có file hoặc kết quả lệnh, không chỉ có chữ Đạt. Phạm vi dừng ở T01.

**Người quyết:** PASS — sẵn sàng cho kiểm thử. Không FAIL. Không quay lại bước C.
