Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T03

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T03 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Hai mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T03, `api.md` mục `POST /api/waitlist-entries`, `blueprint.md` bảng chuyển dòng chờ, `business-rules.md` WL-BR-04, WL-BR-05, WL-BR-06, WL-BR-07, WL-BR-09, `traceability.md`, ngữ cảnh T01 và T02, `src/services/appointmentService.js`, `src/errors.js`.

T03 thêm luật ghi dòng trong `src/services/waitlistService.js`: một hàm cho bệnh nhân tự ghi và một lối cho nhân viên ghi giúp. Hàm nhận dữ liệu đã tách khỏi request. Route gắn ở T11.

## Story và tiêu chí

| Thông tin | Liên quan tới T03 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-01, AC-01.1 | Bệnh nhân tự ghi một bác sĩ có thật, chưa có dòng `active` cùng đích. Dòng của `req.user.patientId`, đích chỉ bác sĩ, mức `normal`, `recorded_at` là lúc ghi. | Thêm luật ghi. | Task T03. AC-01.1. |
| US-01, AC-01.2 | Cùng luật, đích chỉ chuyên khoa. | Cùng hàm, đích kia. | AC-01.2. |
| US-01, AC-01.3 | Dòng `removed` cùng đích không chặn dòng mới. Mốc của dòng mới là lần ghi mới. | Không coi `removed` là còn dòng. | AC-01.3. Blueprint: phần chỉ mục chỉ `status = 'active'`. |
| US-01, AC-01.4 | Thiếu đích, cả hai đích, hoặc đích không có thật: không tạo dòng. Câu đúng bảng hợp đồng. | Trả lỗi, không ghi. | AC-01.4. `api.md` các câu 400 và 404. |
| US-01, AC-01.5 | Còn dòng `active` cùng bệnh nhân và cùng đích thì từ chối, `recorded_at` cũ giữ nguyên, kể cả hai request cùng lúc nhờ chỉ mục. | Trả 409 «Đã có dòng chờ cho đích này». | AC-01.5. Task T03. |
| US-01, AC-01.6 | Bệnh nhân gửi `patientId` của người khác: không tạo dòng, dòng đang có không đổi, 403 «Không đủ quyền». | Từ chối trước khi ghi. | AC-01.6. `api.md` hàng 403. |
| US-06, AC-06.1, AC-06.2 | Nhân viên ghi giúp một đích có thật. Mức lưu `normal` cả khi body có mức. | Lối nhân viên trong cùng service. | AC-06.1, AC-06.2. `api.md`: có gửi mức thì vẫn lưu `normal`. |
| US-06, AC-06.3 | Thiếu `patientId`, thiếu đích, cả hai đích, hoặc đích không có thật: không tạo dòng. | Câu 400 hoặc 404 của bảng hợp đồng. | AC-06.3. |
| US-06, AC-06.4 | Cùng cửa 409 của AC-01.5 khi nhân viên ghi trùng đích còn `active`. | Cùng câu 409. | AC-06.4. |
| US-06, AC-06.5 | Người không phải bệnh nhân của dòng và không phải nhân viên: 403, không tạo dòng. Chưa đăng nhập là cửa 401 của `demoAuth`, gắn ở T11, không thuộc hàm này. | Hàm trả 403 cho người đã có `req.user` mà không phải hai vai được ghi. | AC-06.5. Task T03: hàm nhận dữ liệu đã tách khỏi request. `api.md`: mọi route đi qua `demoAuth`. |

`api.md` gắn câu 400 «Thiếu bệnh nhân» với nhân viên không gửi `patientId`. Bệnh nhân lấy `patientId` từ `req.user.patientId`, không đọc mức từ body. AC-01.4 còn chữ «thiếu bệnh nhân» trên đường bệnh nhân; hợp đồng đã chốt không có cửa đó. T03 lấy bảng `api.md`, không mở câu mới.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T03 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-04 | Một dòng là một bệnh nhân và một đích, bác sĩ hoặc chuyên khoa. Bệnh nhân tự ghi hoặc nhân viên ghi giúp. | Thực thi ở hàm ghi. | WL-BR-04. |
| WL-BR-05 | Phần ghi: bệnh nhân chỉ dòng của mình; nhân viên ghi giúp. Người khác thì dòng không đổi và câu không đủ quyền. Phần gỡ không thuộc T03. | Thực thi phần ghi. | WL-BR-05. Task T03. |
| WL-BR-06 | Đúng một đích. Thiếu đích, cả hai đích, đích không có thật: không tạo dòng, có câu riêng. Bệnh nhân tự ghi để trống mức thì `normal`. | Thực thi. CHECK đúng một đích đã có ở T01. | WL-BR-06. `api.md`. |
| WL-BR-07 | Nhiều đích khác nhau thì mỗi đích một dòng. Cùng đích còn dòng thì lần sau bị từ chối, mốc cũ không đổi. | Thực thi với chỉ mục T01. | WL-BR-07. AC-01.5, AC-06.4. |
| WL-BR-09 | Mức lúc ghi là Thường, không ghi vào `patients`. Khẩn và Ưu tiên chỉ qua hợp đồng gán mức, task T04. | Ghi `normal` trên `waitlist_entries`. Không sửa `patients`. | WL-BR-09. `api.md`. |
| Nguyên tắc V | Hai lần ghi cùng lúc: một lần thành, một dòng, `recorded_at` của dòng đã có không đổi. Vi phạm chỉ mục trả câu tiếng Việt của hợp đồng, không trả câu PostgreSQL. | Bắt vi phạm chỉ mục trong service. | Blueprint mục Đồng thời. Task T03. SR03. |

Ánh xạ đã ghi: `urgent` Khẩn, `high` Ưu tiên, `normal` Thường. T03 không ghi `urgent` hay `high`.

## Giao diện

Không có thành phần giao diện. Căn cứ: task T03, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T03 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/waitlistService.js` | Chỗ luật ghi. Không gọi service khác. | Thêm file, hoặc thêm hàm vào file này nếu task sau tạo sau. T03 là task đầu thêm file theo thứ tự phụ thuộc T02. | Task T03. Blueprint: service không gọi service. |
| `POST /api/waitlist-entries` | Hàm trả đúng mã 400, 403, 404, 409 và câu trong bảng hợp đồng. Thành công là dòng `active`, `priority` `normal`, `recordedAt` lúc ghi. Bọc `data` và mã 201 là route T11. | Hàm trả dữ liệu và lỗi đúng bảng. Route chưa gắn. | Task T03, cột Hợp đồng. `api.md`. |
| `errors.httpError` | Mẫu lỗi có `statusCode` và câu tiếng Việt. | Dùng lại. | Blueprint hàng `errors.httpError`. `src/errors.js`. |
| `utils/validate.js` `required` | Đang ném `Thiếu ${name}`. Câu đó không trùng «Thiếu đích» hay «Thiếu bệnh nhân». | Không dùng câu của `required` cho hai câu hợp đồng. Không sửa `validate.js`: task không nói sửa file đó. | `validate.js`. `api.md`. |
| `appointmentService` và các service khác | Không gọi. | Không gọi. | Task T03. Nguyên tắc III. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T03 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlist_entries` | Ghi một dòng qua T02. `status` mặc định `'active'` đã chốt ở T01. `recorded_at` mặc định `now()` đã chốt ở T01. Task nói mốc là lúc ghi. | Ghi dòng mới. Không đổi DDL. | Task T03. Ngữ cảnh T01, mục Người chốt. |
| `patients`, `doctors`, `specializations` | Đọc để biết bệnh nhân và đích có thật. Không thêm cột, không sửa hồ sơ. | Đọc. | Task T03, cột Dữ liệu. WL-BR-39. |
| `waitlist_offers`, `waitlist_messages`, `slots`, `appointments` | Không ghi. | Không đổi. | Task T03 không nêu các bảng đó. |

`priority` lưu `normal`, không để `null`. `null` là thiếu mức trên dòng đã có, việc của phép chọn T05, không phải kết quả của lần ghi này.

## File mã cần đọc

| File | Liên quan tới T03 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/appointmentService.js` | Mẫu service: `httpError`, không nhận `req`. `cancelAppointment` kiểm chủ trong service. | Không sửa. Đọc mẫu kiểm chủ. | Impact-analysis hàng AC-01.4 … AC-01.6: mẫu của `cancelAppointment`. Nguyên tắc III. |
| `src/errors.js` | `httpError(statusCode, message)`. | Dùng lại. | Blueprint. |
| `src/repositories/waitlistRepository.js` | Câu ghi dòng, khi T02 đã có câu đó. | Gọi. Không viết SQL trong service. | Task T03. Nguyên tắc III. |
| Ngữ cảnh T02, mục Người chốt | `insertEntry`, `findPatientById`, `findDoctorById`, `findSpecializationById`. | Gọi. Không viết SQL trong service. | Ngữ cảnh T02. |

## Quy ước và ràng buộc áp vào T03

| Thông tin | Liên quan tới T03 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III | Luật và mã lỗi nghiệp vụ ở service. Service không đụng `req` / `res`. Không gọi service khác. | Áp vào hàm ghi. | Nguyên tắc III. Task T03: hàm nhận dữ liệu đã tách khỏi request. |
| Nguyên tắc I | Không đổi 16 endpoint. Không sửa 14 test. | Không đụng. | Nguyên tắc I. |
| Nguyên tắc II | Không thêm thư viện. | Giữ ngăn xếp. | Nguyên tắc II. |
| Nguyên tắc VII | Không chọn câu SQL hay mã lỗi PostgreSQL rồi xem như đã chốt. | Người chốt đã trả lời. C3 lấy lời đó. | Nguyên tắc VII. |
| Nguyên tắc VIII | Không thêm test. | Không thêm. | Task-plan. Ca AC-01 là T20, ca AC-06 là T21. |
| Lỗi mới bằng tiếng Việt, không lộ SQL | Câu 409 của hợp đồng thay cho câu chỉ mục. Middleware `server.js` không sửa. | Bắt trong service. | Blueprint mục Đồng thời. Ràng buộc kỹ thuật. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T03: T02. T04 và T11 đứng sau và không thuộc việc của task này. Căn cứ: mục T03.

Rủi ro đã có:

| Thông tin | Liên quan tới T03 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Service không bắt vi phạm chỉ mục thì middleware trả `error.message` của PostgreSQL. | T03 phải trả «Đã có dòng chờ cho đích này». | Bắt trong service. Không sửa middleware. | SR03. Impact-analysis hàng middleware. |
| Hồ sơ không đặt tên hàm JavaScript. | Không ghi tên vào ngữ cảnh. Task sau gọi đúng việc ghi đã mô tả. | Không xem tên tự đặt là hợp đồng. | Task T03 nói «một hàm» và «một lối», không đặt tên. |

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | Vi phạm chỉ mục nhận bằng `error.code === '23505'`. Không đọc `error.message` ra JSON. Hai chỉ mục dòng chờ, `one_active_waitlist_entry_per_patient_doctor` và `one_active_waitlist_entry_per_patient_specialization`, đọc ở `error.constraint`, trả 409 «Đã có dòng chờ cho đích này». Tên chỉ mục không đưa vào câu trả. |
| 2 | Trước khi ghi, gọi `findPatientById`, và `findDoctorById` hoặc `findSpecializationById`, đúng câu T02. Không có dòng thì 404 đúng bảng `api.md`. Rồi `insertEntry`. Hai request cùng lúc vẫn nhờ chỉ mục: lệnh thua cũng ra 23505 và cùng câu 409. Không thêm câu SQL mới. |
