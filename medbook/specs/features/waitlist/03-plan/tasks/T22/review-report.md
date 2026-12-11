Trạng thái: Đã chốt

# T22 — Review mã và test

> **Bước:** C5 · **Chức năng:** waitlist · **Task:** T22 · **Ngày:** 2026-12-09

| ID | Mô tả | Vị trí | Mức | Tác động | Đề xuất | Người quyết |
| --- | --- | --- | --- | --- | --- | --- |
| T22-R1 | Ca không mở trình duyệt nên không bấm nút thật. | `tests/waitlist-patient-remove.test.js` và file view | Minor | Hành vi HTTP đã chạy. Câu UI được khóa bằng source. | Giữ. Không thêm thư viện trình duyệt. | Từ chối thêm trình duyệt. |

Không có Critical hay Major.

## Đã xử lý

Không có issue được chấp nhận để sửa. C6 không sửa mã và không sửa ca.

`npm test` sau review: 104 pass, 0 fail.

## Duyệt

Người phân tích, 2026-12-09. **Quyết định:** chốt C5.
