Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T15

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T15 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. `expiresAt` và hai câu kind lấy T06 và T05. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T15, `api.md` mục activations, `src/routes/appointments.routes.js`.

T15 thêm `POST /api/waitlist/activations` vào router T11. Route hủy không gọi route này. Một lời gọi tới hàm T10.

## Story và tiêu chí

| Thông tin | Liên quan tới T15 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-10, AC-10.1, AC-10.2 | Cửa HTTP sau hủy thành công. Tạo đề xuất là T10 gọi T05. | Thêm route. | Task T15. |
| US-10, AC-10.8 | Lịch không `cancelled`: 409 của hàm T10. Khi hủy trả 404, 409 hoặc 403 thì view không gọi route này, việc T19. | Route vẫn trả đúng bảng nếu bị gọi với lịch chưa hủy. | Task T15. `api.md`. |
| US-11 | Nhân viên nhận kind tin khi không có đề xuất, gồm kind T10 trả. | Trả nguyên kết quả hàm. | `api.md` dữ liệu ra nhân viên. |

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T15 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III | Một lời gọi. Không SQL. Không phép chọn trong route. | Áp vào. | Task T15. |
| WL-BR-01 | Route này không được gắn vào `POST /api/appointments/:id/cancel`. | Không sửa `appointments.routes.js`. | `api.md`: route hủy không gọi hợp đồng này. Blueprint. |
| Nguyên tắc I | Response lỗi của route này không sửa response HT-API-16. | Không đụng handler hủy. | Task T15. |

## Giao diện

Không đụng. Căn cứ: task T15.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T15 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Bảng activations | Bệnh nhân: 200 `{ "data": { "ok": true } }` khi không lỗi. Nhân viên vừa tạo đề xuất: 201 `{ "data": { "offer", "message" } }`. Nhân viên không tạo đề xuất: 200, `offer` null và `message`. Đã có chuỗi: 200, không tạo thêm. | Bọc đúng mã và hình mà hàm T10 phân nhánh. | `api.md`. Task T15. |
| Kind `past_start` | Cộng vào hợp đồng nhân viên, câu đã chốt ở câu 3. `api.md` chưa ghi kind này. | Trả kind đó khi hàm T10 trả. Không sửa `api.md`. | Task T15. Người quyết câu 3. |
| 400, 403, 404, 409 | Đúng câu bảng. | Đưa `httpError` của hàm ra response qua `next`. | `api.md`. |
| Hàm T10 | Một lời gọi. | Gọi. | Task T15. |

Hồ sơ nói 201 khi nhân viên vừa tạo một đề xuất và 200 ở các nhánh kia. Hồ sơ không nói route tự quyết định 201 bằng cách đọc lại bảng. Route lấy nhánh từ kết quả hàm. Không thêm trường.

## Dữ liệu và trạng thái

Không đụng trực tiếp. Căn cứ: task T15.

## File mã cần đọc

| File | Liên quan tới T15 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/routes/waitlist.routes.js` | File đích. | Thêm route. | Task T15. |
| `src/routes/appointments.routes.js` | Handler cancel. | Không sửa. | Task T15. Nguyên tắc I. |
| `src/services/waitlistService.js` | Hàm T10. | Gọi. | Task T15. |
| `server.js` | Handler lỗi không sửa. | Không sửa, nếu T11 đã gắn router. | Blueprint. |

## Quy ước và ràng buộc áp vào T15

Nguyên tắc I, II, III, VIII. Ca kích hoạt nằm ở T29, T30, T31, T32, T33, T34 tùy tiêu chí. T15 không thêm test.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T10 và T11. T19 gọi route này từ view.

Rủi ro đã có: lỗi route này không được làm đổi body HT-API-16. Hai request là hai response. Căn cứ: `api.md`. SR07.

## Người chốt

Dấu của người dùng, 2026-12-09. Route không đặt câu và không định dạng.

`expiresAt` trong `offer` là chuỗi T06. Hai câu `invalid_type` và `invalid_target` là câu T05. Route trả `kind` trong `message` đúng `api.md`, không thêm trường chữ. `appointmentId` không đọc ra số: service `toInt` trả null thì 400 «Thiếu appointmentId», đúng hàng 400 của activations. Route đưa nguyên body vào hàm T10.
