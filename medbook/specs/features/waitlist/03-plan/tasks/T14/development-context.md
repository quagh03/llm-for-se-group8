Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T14

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T14 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Định dạng thời điểm lấy T06. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T14, `api.md` hai GET, `src/middleware/requireRole.js`.

T14 thêm `GET /api/my-waitlist` và `GET /api/waitlist` vào router T11. Mỗi route một lời gọi. Phép so hạn chạy trong service trước khi trả.

## Story và tiêu chí

| Thông tin | Liên quan tới T14 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-03, AC-03.1 … AC-03.5 | Cửa HTTP bản đọc bệnh nhân. AC-03.4 là 401 của `demoAuth`. AC-03.5 là bản đọc không có tham số chọn người khác. | Thêm GET bệnh nhân. | Task T14. `api.md`. |
| US-09, AC-09.1 … AC-09.4 | Cửa HTTP bản đọc nhân viên. AC-09.3 là 401. | Thêm GET nhân viên. | Task T14. |
| US-11, AC-11.3, phần không kèm hai câu | Khi suất còn đề xuất `open`, bản đọc không kèm `no_candidate` và `exhausted`. Việc lọc là T06. Route không lọc lại. | Gọi bản đọc T06. | Task T14. |

Bệnh nhân gọi GET nhân viên thì 403 «Không đủ quyền». Nhân viên gọi GET của bệnh nhân thì 403 «Không đủ quyền». Căn cứ: task T14. `api.md` hai bảng lỗi.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T14 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III | Mỗi route một lời gọi. Không SQL. Không phép so trong route. | Áp vào hai handler. | Task T14. |
| WL-BR-08 | Đúng vai mới vào đúng GET. Kiểm phần của ai nằm trong service. | Route chặn sai vai. Service lọc dữ liệu. | WL-BR-08. `api.md`. SR09. |
| `requireRole` | Đang trả 403 «Không đủ quyền». Đúng câu hai GET. | Dùng lại cho cửa vai của hai GET. | `requireRole.js`. `api.md`. |

## Giao diện

Không đụng. Vùng xem là T17 và T18. Căn cứ: task T14, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T14 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Hai GET | 200 và hình `data` đúng `api.md`. Không body. | Thêm hai route. | Task T14. |
| Bản đọc T06 | Một lời gọi mỗi route. Phép so nằm trong service. | Gọi. | Task T14. |
| HT-API-13, HT-API-14 | Giữ nguyên. Không thêm trường chờ vào hai API lịch. | Không sửa. | `api.md` mục hợp đồng đang có. Nguyên tắc I. |

## Dữ liệu và trạng thái

Không đụng trực tiếp. So hạn có thể đổi đề xuất trong service khi GET chạy. Route không ghi. Căn cứ: task T14. Blueprint hàng AC-10.5.

## File mã cần đọc

| File | Liên quan tới T14 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/routes/waitlist.routes.js` | File đích. | Thêm hai GET. | Task T14. |
| `src/routes/appointments.routes.js` | `requireRole("patient")` trên `GET /my-appointments`, `requireRole("staff")` trên `GET /appointments`. | Không sửa. Đọc mẫu cửa vai. | Mã đang có. `api.md`. |
| `src/services/waitlistService.js` | Hai bản đọc T06. | Gọi. | Task T14. |

## Quy ước và ràng buộc áp vào T14

Nguyên tắc I, II, III, VIII. Ca xem là T25 và T26. Không trả số điện thoại. Không sửa handler lỗi.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T06 và T11.

Rủi ro đã có: GET có thể hết hạn đề xuất và tạo đề xuất cho người kế trong service. Response bệnh nhân không kèm đề xuất người kế. Việc đó là T06, không phải lọc thêm ở route. Căn cứ: security-review đoạn sau SR10. AC-10.5.

## Người chốt

Dấu của người dùng, 2026-12-09. T14 không chọn định dạng.

`expiresAt`, `recordedAt`, `createdAt` ra đúng chuỗi T06 đã chốt, vì service trả kết quả của `listEntriesForRead`, `listOffersForRead`, `listMessagesForRead`. Route không định dạng lại. Route chỉ gọi bản đọc và `res.json({ data })`.
