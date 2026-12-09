Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T19

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T19 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Câu toast lỗi đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T19, `blueprint.md` bước 1 đến 4 và bước 9, `api.md` HT-API-16 và activations, `security-reliability-review.md` SR07, SR05, `public/js/views/patient.js`, `public/js/views/staff.js`, `public/js/api.js`, `public/js/ui.js`.

T19 sửa hai hàm `cancelAppointment`, một trong `patient.js` và một trong `staff.js`. Sau khi `POST /api/appointments/:id/cancel` thành công và sau toast «Đã hủy lịch hẹn», trước `medbook:reload`, gọi `POST /api/waitlist/activations` với mã lịch vừa hủy. Không sửa `confirmAppointment`. Không sửa HT-API-16.

## Story và tiêu chí

| Thông tin | Liên quan tới T19 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-10, AC-10.1, AC-10.2 | Cửa view: hủy thành công rồi kích hoạt. Hình thức và người được mời do route T15. | Thêm lời gọi trong hai hàm. | Task T19. Blueprint bước 4. |
| US-10, AC-10.8 | Hủy trả 404, 409 hoặc 403: không toast thành công, không gọi kích hoạt, không phát reload. | Giữ thứ tự hiện có: `api` ném lỗi thì không tới toast và không tới reload. | AC-10.8. Blueprint hàng AC-10.8. SR05. |
| SR07 | Khi lời gọi kích hoạt lỗi: toast riêng, gọi lại đúng một lần cùng mã lịch. Lần gọi lại cũng lỗi thì giữ toast lỗi rồi phát reload. Không vòng lặp. Vẫn phát reload sau lần gọi cuối. | Thêm nhánh đó trong hai hàm. | Task T19. SR07 cách giảm. |

Hủy gọi thẳng HT-API-16, không qua hai hàm view, không chạy bước 4. Không có đề xuất. Đó là đánh đổi đã chấp nhận, không sửa thêm cửa. Căn cứ: blueprint sau bước 10. SR07.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T19 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-01 | Kích hoạt sau hủy thành công ở hai hàm view, cả lịch đã đặt và lịch đã xác nhận, vì cả hai đều đi qua nút Hủy đang có. | Gọi activations sau hủy thành công. | WL-BR-01. Blueprint hàng AC-10.2. |
| WL-BR-27 | Lời gọi kích hoạt đứng trước `medbook:reload`. | Đổi thứ tự trong hai hàm: toast thành công, rồi activations, rồi reload. | Blueprint bước 3 và 4. Task T19. |
| HT-BR-09 | Điều kiện 404, 403, 409 và body hủy giữ nguyên trên HT-API-16. | Không đổi request hủy. Request đang gửi body `"{}"`. | `api.md` hàng HT-API-16. Hai hàm đang gửi `body: "{}"`. |
| Nguyên tắc I | Không sửa route hủy. | Không sửa `appointments.routes.js`. | Task T19. |

`api()` ném `Error(payload.error)` khi response không ok. `onClick` trong `ui.js` bắt lỗi và `toast(error.message)`. Vì vậy 404, 409, 403 của hủy không chạy tới toast «Đã hủy lịch hẹn» nếu `await api` đứng trước toast, đúng mã đang có. T19 giữ cửa đó.

## Giao diện

| Thông tin | Liên quan tới T19 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `patient.js` `cancelAppointment` | Đang: gọi hủy, toast «Đã hủy lịch hẹn», phát `medbook:reload`. | Đổi: chen activations giữa toast thành công và reload, cộng nhánh lỗi SR07. | Task T19. Mã dòng hàm. |
| `staff.js` `cancelAppointment` | Cùng ba bước. | Cùng cách sửa. | Task T19. Blueprint hàng `staff.js`. |
| `confirmAppointment` | Toast «Đã xác nhận lịch hẹn» rồi reload. | Không sửa. | Task T19. |
| Nút Hủy đang có | `data-cancel` trên lịch đang hoạt động. | Dùng lại nút. Không thêm nút kích hoạt. | Blueprint bước 1. |

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T19 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| HT-API-16 | `POST /api/appointments/:id/cancel`. | Gọi như đang gọi. Không đổi request. | Task T19. |
| `POST /api/waitlist/activations` | Body `{ "appointmentId": <mã lịch vừa hủy> }`. Header do `api()`. | Thêm lời gọi. | `api.md`. Task T19. |
| Service | Không đụng. | Không sửa. | Task T19, cột Dịch vụ. |

Bệnh nhân nhận `data.ok`. Nhân viên nhận offer hoặc message. View không được hồ sơ bắt vẽ kết quả đó trong hàm hủy. Vùng xem tải lại sau reload là T17 và T18. T19 không vẽ vùng.

## Dữ liệu và trạng thái

Không đụng bảng. Căn cứ: task T19, cột Dữ liệu.

## File mã cần đọc

| File | Liên quan tới T19 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `public/js/views/patient.js` | Hàm `cancelAppointment`. | Đổi hàm này. | Task T19. |
| `public/js/views/staff.js` | Hàm `cancelAppointment`. | Đổi hàm này. | Task T19. |
| `public/js/api.js` | `api` ném lỗi, trả `data` khi thành công. | Dùng lại. Không sửa. | Blueprint hàng AC-10.8. |
| `public/js/ui.js` | `onClick` toast lỗi hủy. | Không sửa. Lỗi kích hoạt phải bị giữ trong hàm, không để `onClick` nuốt mất reload. | Task T19: lỗi lời gọi kích hoạt bị giữ trong hàm. |
| `public/js/main.js` | Listener reload gọi `loadAll`. | Không sửa listener. | Task T17 và T18: handler giữ nguyên. Blueprint bước 9. |

Đoạn đang có, cả hai file, mà T19 đổi phần sau toast:

```javascript
await api(`/api/appointments/${id}/cancel`, { method: "POST", body: "{}" });
toast("Đã hủy lịch hẹn");
window.dispatchEvent(new CustomEvent("medbook:reload"));
```

## Quy ước và ràng buộc áp vào T19

| Thông tin | Liên quan tới T19 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc I | Không đổi HT-API-16. | Không sửa route và service hủy. | Task T19. |
| Nguyên tắc II | Không việc nền, không vòng lặp gọi lại. | Đúng một lần gọi lại. | SR07. WL-BR-19. |
| Nguyên tắc VIII | Không thêm test. Ca cửa view là T29 và AC-10.8 ở T31. | Không thêm. | Task-plan. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T15.

Rủi ro đã có: người rời trang trước khi bước 4 được gửi vẫn không có đề xuất. Không thêm cửa khác. Căn cứ: SR07 phần còn được chấp nhận.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | Toast lỗi của bước kích hoạt là `error.message` mà `api()` đã ném từ `payload.error`. Đó là câu tiếng Việt của route kích hoạt, không phải câu mới. Chuỗi rỗng thì toast «Không kích hoạt được danh sách chờ». Không xóa toast trước khi reload. Toast thành công vẫn là «Đã hủy lịch hẹn», chỉ sau khi hủy trả thành công. |

Thứ tự trong cả hai hàm `cancelAppointment`: `await` hủy; nếu ném thì không toast thành công, không gọi kích hoạt, không reload. Hủy xong thì toast «Đã hủy lịch hẹn», rồi `await` activations trong `try`. Lỗi thì toast câu trên và gọi activations đúng một lần nữa. Lần hai cũng lỗi thì toast lại câu đó rồi `dispatchEvent` reload. Lần một thành công thì reload, không gọi lần hai. `try` nằm trong hàm, để `onClick` của `ui.js` không nuốt mất reload. Không sửa `ui.js`.
