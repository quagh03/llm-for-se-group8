Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T11

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T11 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. `recordedAt` lấy dạng đã chốt ở T06. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T11, `api.md` mục `POST /api/waitlist-entries` và đoạn đầu file, `blueprint.md` hàng `server.js` và hàng `waitlist.routes.js`, `server.js`, `src/routes/appointments.routes.js`, `src/middleware/demoAuth.js`, `src/middleware/requireRole.js`.

T11 thêm `src/routes/waitlist.routes.js` với `POST /api/waitlist-entries`. Route đi qua `demoAuth`, gọi đúng một hàm ghi của T03, không viết SQL và không chứa luật. Gắn `app.use("/api", waitlistRoutes)` trong `server.js` trước handler 404 của `/api`.

## Story và tiêu chí

| Thông tin | Liên quan tới T11 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-01, AC-01.1 … AC-01.6 | Cửa HTTP của bệnh nhân tự ghi. Luật và câu lỗi nằm ở T03. Route gọi một hàm. | Thêm route. | Task T11. |
| US-06, AC-06.1 … AC-06.5 | Cùng route, body nhân viên có `patientId`. | Cùng route. | Task T11. `api.md`. |
| AC-01.6, AC-06.5, AC-03.4 ở cửa 401 | Thiếu header, header không phải số, hoặc không có người dùng: 401 với đúng ba câu đang có. | Dùng `demoAuth`. Không viết lại ba câu. | Task T11. `api.md` đoạn đầu. `authService.authenticateByHeader`. |

Ba câu 401 đang có: «Thiếu tài khoản demo», «Tài khoản demo không hợp lệ», «Không tìm thấy tài khoản demo».

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T11 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| HT-BR-02 | Route mới đòi header `X-Demo-User-Id`. | `demoAuth`. | HT-BR-02. Blueprint hàng `demoAuth`. |
| Nguyên tắc III | Route nhận và trả HTTP, gọi một hàm service. Không SQL, không luật ghi. | Áp vào handler. | Nguyên tắc III. Task T11. |
| WL-BR-08, phần chưa đăng nhập | Chưa đăng nhập thì dừng ở 401, trước service. | `demoAuth`. | `api.md`. |
| SR09 | Route không quyết định dòng nào là của người gọi. `patientId` bệnh nhân lấy từ `req.user.patientId` khi gọi hàm. Body bệnh nhân không đọc mức. | Tách dữ liệu rồi gọi T03. | SR09. `api.md` dữ liệu vào. |

`requireRole` đang trả 403 «Không đủ quyền» khi vai không nằm trong danh sách. Hợp đồng ghi cho cả bệnh nhân và nhân viên, và 403 khi không phải hai vai đó. Quy tắc đã chốt chỉ có hai vai. T11 không thêm vai. Hồ sơ không nói bắt buộc gắn `requireRole` trên route này. Kiểm chủ và 403 ghi hộ nằm trong T03.

## Giao diện

Không đụng. Căn cứ: task T11, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T11 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `POST /api/waitlist-entries` | Đúng bảng `api.md`. 201, `data` là dòng chờ. Lỗi `{ "error": "<câu>" }`. | Thêm handler. | Task T11. `api.md`. |
| Hàm ghi T03 | Đúng một lời gọi. | Gọi. Không viết lại luật. | Task T11. |
| Ba router cũ | `auth.routes.js`, `doctors.routes.js`, `appointments.routes.js`. | Không sửa. | Blueprint hàng `server.js`. |
| Handler lỗi `server.js` | Giữ nguyên. Lỗi `httpError` đi qua `next`. | Không sửa. | Task T11. Blueprint. |
| Handler 404 `/api` | «Không tìm thấy API» giữ nguyên. Route mới đứng trước handler này. | Thêm một `app.use` phía trên. | `server.js` dòng gắn router và handler 404. Blueprint. |

Mẫu đang có trong `appointments.routes.js`: `demoAuth`, `try/catch`, `next(error)`, thành công `res.status(201).json({ data })` hoặc `res.json({ data })`. T11 đi cùng mẫu đó cho route mới. Không đổi file lịch.

## Dữ liệu và trạng thái

Không đụng trực tiếp. Ghi dòng là T03 qua T02. Căn cứ: task T11, cột Dữ liệu.

`recordedAt` trên `data` là chuỗi T06 đã chốt. Service đọc lại dòng đã định dạng. Route không định dạng.

## File mã cần đọc

| File | Liên quan tới T11 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `server.js` | Chỗ gắn `app.use("/api", …)` và handler 404, handler lỗi. | Đổi: một dòng gắn router mới trước 404. | Task T11. |
| `src/routes/appointments.routes.js` | Mẫu router. Route hủy giữ một lời gọi `cancelAppointment`. | Không sửa. | Blueprint hàng route mới. |
| `src/middleware/demoAuth.js` | Gắn `req.user`. | Dùng lại. | Blueprint. |
| `src/services/waitlistService.js` | Hàm ghi T03. | Gọi. | Task T11. |

## Quy ước và ràng buộc áp vào T11

| Thông tin | Liên quan tới T11 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc I | Không đổi request, response, mã lỗi của 16 endpoint. | Không sửa ba router cũ. | Nguyên tắc I. |
| Nguyên tắc II, VIII | Không thư viện. Không test. Ca ghi là T20 và T21. | Giữ. | Task-plan. |
| Nguyên tắc III | Không nhân rộng mẫu route gọi thẳng repository. Bốn endpoint chỉ đọc đang gọi repository không phải mẫu để thêm. | Route mới gọi service. | Nguyên tắc III. WL-BR-39. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T11: T03. T12, T13, T14, T15, T16 gắn thêm route vào file này và không thuộc T11.

Rủi ro đã có: middleware vẫn trả `error.message` khi service không bắt. T11 không sửa middleware. Căn cứ: impact-analysis hàng middleware.

## Người chốt

Dấu của người dùng, 2026-12-09. T11 không mở câu mới.

`recordedAt` trong 201 là chuỗi T06 đã chốt. Sau `insertEntry`, service đọc lại dòng bằng `listEntriesForRead` hoặc `find` đã định dạng, rồi route bọc `{ data }`. Route không định dạng thời điểm. Route bệnh nhân không gửi `patientId` của body vào hàm khi người gọi là bệnh nhân: `patientId` lấy từ `req.user.patientId`. Nếu body bệnh nhân có `patientId` khác người gọi, vẫn truyền giá trị đó vào hàm để T03 trả 403, đúng AC-01.6.
