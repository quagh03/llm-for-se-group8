Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T12

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T12 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Chỗ ném 404 khi `:id` không phải số đã có lời ở cuối file. `recordedAt` lấy T06. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T12, `api.md` mục priority, `src/utils/validate.js`, `src/middleware/requireRole.js`.

T12 thêm `POST /api/waitlist-entries/:id/priority` vào router của T11. Một lời gọi tới hàm T04. `:id` không đọc ra số thì 404.

## Story và tiêu chí

| Thông tin | Liên quan tới T12 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-08, AC-08.1, AC-08.2 | Cửa HTTP để nhân viên gán hoặc đổi mức. Phần lưu mức là T04. Phần đề xuất đầu sau hủy không thuộc T12. | Thêm route. | Task T12. |
| US-08, AC-08.3 | Bệnh nhân gọi, kể cả trên dòng của mình: 403 «Không đủ quyền». Mức không đổi. | Route gọi hàm T04, nơi trả 403. | AC-08.3. `api.md`. |

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T12 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III | Một lời gọi. Không SQL. Không luật mức trong handler. | Áp vào route. | Task T12. Nguyên tắc III. |
| HT-BR-02 | Đi qua `demoAuth` như mọi route trong file. | Dùng lại middleware đã gắn ở T11. | `api.md` đoạn đầu. |
| `api.md` | `:id` không đọc ra số thì không tìm thấy. Câu 404 «Không tìm thấy dòng chờ». | Service gọi `toInt`. Route đưa nguyên `req.params.id`. | `api.md`. Mục Người chốt. Mẫu `appointments.routes.js` đưa id vào service. |

`toInt` đang trả `null` khi không đọc ra số. `required` ném «Thiếu ${name}», không trùng «Mức ưu tiên không hợp lệ». Câu 400 thuộc T04. T12 không đổi `validate.js`.

## Giao diện

Không đụng. Căn cứ: task T12.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T12 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Bảng priority | 200, `data` là dòng với mức đã lưu. 400, 403, 404, 409 đúng câu bảng. | Thêm handler. | `api.md`. |
| Hàm T04 | Một lời gọi. | Gọi. | Task T12. |
| Router T11 | Thêm route vào file đã có. | Đổi file route. Không thêm router thứ hai. | Task T12. |

## Dữ liệu và trạng thái

Không đụng trực tiếp. Căn cứ: task T12, cột Dữ liệu.

## File mã cần đọc

| File | Liên quan tới T12 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/routes/waitlist.routes.js` | File T11. | Thêm route. | Task T12. |
| `src/utils/validate.js` | `toInt`. | Đọc. Không sửa. | Task T12: id không đọc ra số. |
| `src/services/waitlistService.js` | Hàm gán mức. | Gọi. | Task T12. |
| `src/routes/appointments.routes.js` | Mẫu `req.params.id` đưa vào service. Route confirm không tự 404 khi id không phải số. | Không sửa. Không lấy chỗ confirm làm câu 404 của priority. | `appointments.routes.js`. Task T12 nói riêng 404. |

## Quy ước và ràng buộc áp vào T12

Nguyên tắc I, II, III, VIII như T11. Ca kiểm mức là T24, không thêm test ở T12. Không đổi `server.js` nếu T11 đã gắn router.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T04 và T11.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | Nhánh id không phải số nằm trong service, không nằm trong route. Route đưa `req.params.id` vào hàm T04, cùng kiểu `appointments.routes.js` đưa id vào `confirmAppointment`. Service gọi `toInt`. `null` thì 404 «Không tìm thấy dòng chờ», trước khi đọc dòng và trước khi ghi. Route không gọi `toInt` và không ném 404. Nguyên tắc III giữ: route không chứa luật. `recordedAt` trong body thành công là dạng T06, service đọc lại bằng câu đã định dạng. |
