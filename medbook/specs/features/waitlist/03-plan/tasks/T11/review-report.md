Trạng thái: Đã chốt

# T11 — Review mã và test

> **Bước:** C5 · **Chức năng:** waitlist · **Task:** T11 · **Ngày:** 2026-12-09
> **Vai:** Người review. Lượt review không sửa mã.

| ID | Mô tả | Vị trí | Mức | Tác động | Đề xuất | Người quyết |
| --- | --- | --- | --- | --- | --- | --- |
| T11-R1 | Bốn hàm đọc thêm trong repository không có trong danh sách hàm đã chốt của T02. | `src/repositories/waitlistRepository.js` | Major | Service cần `expires_at`, `source_appointment_id` và dòng đã gỡ. Nếu xóa, chấp nhận, quá hạn và gọi lại kích hoạt không chỉ đúng chuỗi. | Giữ bốn hàm. Không thêm trường vào JSON của api.md. | Từ chối việc xóa. Giữ hàm. Lý do ở trên. Không sửa hồ sơ đã chốt. |
| T11-R2 | AC-10.10 không có dữ liệu hợp lệ để chạy vì CHECK `appointments.type`. | `waitlistService.js` nhánh `invalid_type` | Minor | Nhánh phòng thủ không được một ca HTTP đi qua. | Không nới CHECK của bảng lịch. | Từ chối nới CHECK. |

Không có issue Critical.

## Đã xử lý

Không có issue nào được đánh dấu Chấp nhận hoặc Sửa đề xuất. C6 không sửa mã.

Kết quả test sau review: `npm test` 104 pass, 0 fail. `npm run lint` thoát mã 0.

Rủi ro còn lại: suất đang có đề xuất `open` vẫn đặt được bằng HT-API-12. Đó là đánh đổi đã nhận, T33 đã thấy 201 và đề xuất vẫn `open`.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Mã không bị sửa trong lượt review.
- [x] Mỗi issue có mức và chỗ cần xem.
- [x] Major đã có quyết định Từ chối, kèm lý do.

**Quyết định:** chốt C5. Không quay lại sửa mã.
