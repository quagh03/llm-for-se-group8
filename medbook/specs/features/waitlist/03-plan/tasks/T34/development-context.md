Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T34

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T34 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Hai mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T34, AC-11, `api.md` activations và GET `/api/waitlist`, blueprint câu `no_candidate` và `exhausted`.

T34 chứng minh nhân viên thấy đúng một trong hai câu khi chuỗi không tạo đề xuất, và không thấy hai câu đó khi suất còn đề xuất `open`. Bệnh nhân trong danh sách không có tin ở AC-11.1. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T34 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-11, AC-11.1 | Không có người khớp: không đề xuất, slot `available`, đặt thường được. Câu «không có người chờ phù hợp». Bệnh nhân trong danh sách không có tin. Chỉ nhân viên thấy. | GET nhân viên và response kích hoạt của nhân viên. Đọc vùng T18. | AC-11.1. Task T34. |
| AC-11.2 | Đã xét hết: câu «đã xét hết danh sách, không ai nhận». Không lịch. Slot `available`. Người đã từ chối hoặc quá hạn không nhận thêm đề xuất cho suất đó. | Đọc tin `exhausted`. | AC-11.2. |
| AC-11.3, phần ghi chú | Suất còn đề xuất `open`: không thấy hai câu trên. Vế giờ trống là T33. | Đọc `messages` không kèm hai kind đó. | Task T34. `api.md` GET `/api/waitlist`. |

Response kích hoạt của bệnh nhân chỉ có `ok` khi không có đề xuất cho chính họ. Căn cứ: task T34. `api.md`.

## Quy tắc phải chứng minh

WL-BR-14, WL-BR-26, WL-BR-36 phần chỉ nhân viên thấy hết người hoặc không có ai phù hợp. Không sửa HT-API-09 để nhét ghi chú. Căn cứ: impact-analysis hàng AC-11.1. Nguyên tắc I.

## Giao diện

Đọc câu trên vùng T18. Không sửa vùng. Căn cứ: task T34.

## Dịch vụ và hợp đồng

`GET /api/waitlist` và response kích hoạt của nhân viên. Không sửa route. Căn cứ: task T34.

## Dữ liệu và trạng thái

Tin `no_candidate` hoặc `exhausted`. Slot `available`. Căn cứ: task T34.

## File mã cần đọc

`tests/api.test.js` mẫu runner. Vùng T18. Route T15, không sửa.

## Quy ước và ràng buộc áp vào T34

Không thêm thư viện kiểm thử. Hai câu `no_candidate` và `exhausted` khóa đúng chữ blueprint. Câu kind khác lấy T05 đã chốt khi ca đụng kind đó.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T15 và T18.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-ordinary-slot.test.js`. Cùng runner `tests/api.test.js`. |
| 2 | Câu trên vùng đọc bằng `fs.readFileSync` `state.js`: «không có người chờ phù hợp» và «đã xét hết danh sách, không ai nhận». Kind và việc không kèm hai tin khi còn đề xuất `open` thì `GET /api/waitlist`. Không trình duyệt. |
