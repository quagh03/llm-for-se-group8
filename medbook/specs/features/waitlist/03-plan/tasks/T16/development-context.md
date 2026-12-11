Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T16

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T16 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Chỗ ném 400 đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T16, `api.md` mục respond, `business-rules.md` WL-BR-22, SR09.

T16 thêm `POST /api/waitlist-offers/:id/respond` vào router T11. Route luôn gọi một hàm phản hồi của service. Hàm đó mới gọi T08 hoặc T09 khi `choice` là một trong hai chữ. Route không suy ra lựa chọn khi `choice` thiếu hoặc lạ.

## Story và tiêu chí

| Thông tin | Liên quan tới T16 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-04, AC-04.1 … AC-04.9 | Cửa HTTP nhánh chấp nhận. Luật ở T08. | Thêm route, gọi T08 khi `choice` là «chấp nhận». | Task T16. |
| US-05, AC-05.1 … AC-05.4 | Cửa HTTP nhánh từ chối. Luật ở T09. | Gọi T09 khi `choice` là «từ chối». | Task T16. |
| AC-04.6 và AC-12.4, nửa bệnh nhân | Thiếu `choice` hoặc khác hai giá trị: 400 «Phản hồi không hợp lệ». Đề xuất vẫn `open`. Không tạo lịch. Không suy ra. Nửa nhân viên của AC-12.4 không có hợp đồng trả lời thay; nhân viên gọi thì 403 ở T08 và T09. | Không gọi T08 hay T09 khi `choice` không phải hai giá trị. | Task T16. `api.md` hàng 400. Traceability AC-12.4. |
| AC-04.9 | Nhân viên và người không phải bệnh nhân của đề xuất: 403. Việc kiểm chủ trong service. | Route không trả lời thay. | `api.md`. SR09. |

`:id` không đọc ra số: 404 «Không tìm thấy đề xuất». Cùng chỗ với T12: service gọi `toInt`, route không ném. `api.md` ghi điều này trên respond.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T16 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-22 | Chỉ «chấp nhận» và «từ chối». Không suy ra. | Route không chọn hộ. | WL-BR-22. Task T16. |
| Nguyên tắc III | Route không chứa luật chấp nhận hay từ chối. | Route luôn gọi một hàm phản hồi. Hàm đó mới chọn T08 hoặc T09. | Nguyên tắc III. Mục Người chốt. |
| US-12 | Không có hợp đồng. | Không thêm route trả lời thay. | Task-plan mục Ngoài task. `api.md` câu mở của respond. |

## Giao diện

Không đụng. Nút chấp nhận và từ chối là T17. Căn cứ: task T16, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T16 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Bảng respond | Mã và câu đúng `api.md`, gồm 409 «Đã hết hạn», «Đề xuất đã kết thúc», «Suất đã có người nhận», «Không còn hiệu lực», «Không nhận chấp nhận». | Bọc kết quả hàm. | `api.md`. |
| T08 | Gọi khi chấp nhận. | Gọi. Không sửa luật. | Task T16. |
| T09 | Gọi khi từ chối. | Gọi. | Task T16. |
| Thành công | 200 và `data` đúng nhánh `api.md`. | `res.json({ data })`. | `api.md`. |

## Dữ liệu và trạng thái

Không đụng trực tiếp. Căn cứ: task T16.

## File mã cần đọc

| File | Liên quan tới T16 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/routes/waitlist.routes.js` | File đích. | Thêm route. | Task T16. |
| `src/services/waitlistService.js` | Hàm T08 và T09. | Gọi một trong hai. | Task T16. |
| `src/utils/validate.js` | `required` ném «Thiếu ${name}», không phải «Phản hồi không hợp lệ». | Không dùng câu đó cho `choice`. Không sửa file. | `validate.js`. `api.md` hàng 400. |

## Quy ước và ràng buộc áp vào T16

Nguyên tắc I, II, III, VIII. Ca chấp nhận là T27, ca từ chối là T28. Không sửa HT-API-12.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T08, T09, T11.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | Route không xét `choice` và không gọi thẳng hàm chấp nhận hay hàm từ chối. Route luôn gọi một hàm phản hồi của service, đưa `req.params.id`, `req.body.choice` và `req.user`. Hàm đó, trước khi vào luật T08 hoặc T09: `toInt` ra null thì 404 «Không tìm thấy đề xuất»; `choice` thiếu hoặc khác «chấp nhận» và «từ chối» thì 400 «Phản hồi không hợp lệ», không gọi hai hàm kia. Đúng hai chữ thì mới gọi T08 hoặc T09. Luật WL-BR-22 nằm trong service, đúng nguyên tắc III. |

`expiresAt` trong `data.offer` là chuỗi T06. Route không định dạng.
