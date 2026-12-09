Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T08

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T08 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Ba mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T08, `api.md` mục respond nhánh chấp nhận, `blueprint.md` hàng `open` sang `accepted` và mục Đồng thời, `business-rules.md` WL-BR-20, WL-BR-30, WL-BR-31, WL-BR-33, WL-BR-34, WL-BR-35, `traceability.md` Người quyết câu 2 và câu 6, `security-reliability-review.md` SR01, SR02, SR04.

T08 thêm luật chấp nhận trong `waitlistService`. Bệnh nhân đứng trên đề xuất chấp nhận khi còn trong hạn, kể cả đúng `expires_at`. Route gắn ở T16. Nhân viên gọi thì 403, không trả lời thay.

## Story và tiêu chí

| Thông tin | Liên quan tới T08 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-04, AC-04.1 | Trong hạn, điều kiện còn đúng: đề xuất `accepted`, một lịch `booked` đúng bệnh nhân, `type` đúng đề xuất, slot `booked`, gỡ đúng dòng đích, dòng đích khác còn, lịch không trùng giờ không bị dời. Một tin bệnh nhân là lịch đã đặt chờ xác nhận. Một tin nhân viên là lịch mới. Không tin bác sĩ. Không đổi hình thức lúc nhận. | Thực thi trong một giao dịch. | AC-04.1. WL-BR-20. `api.md` dữ liệu ra chấp nhận. |
| US-04, AC-04.2 | Đúng bằng `expires_at` vẫn là chấp nhận, cùng kết quả, `type` của đề xuất. | Không đưa vào AC-10.5. | AC-04.2. Blueprint đoạn sau bảng ngoại lệ. |
| US-04, AC-04.3 | Đề xuất đã `expired` trước request: 409 «Đã hết hạn». Không tạo lịch. Đề xuất giữ `expired`. Đề xuất `open` của người đang được xét sau giữ nguyên. | Không nhận. | AC-04.3. WL-BR-25. `api.md`. |
| US-04, AC-04.4 | Không còn trong danh sách, trùng giờ, hoặc suất không còn dành cho đề xuất: không nhận, không tạo lịch, không đổi lịch đang có, đề xuất `closed`. `closed_reason` lần lượt `not_on_list`, `overlap`, `slot_not_for_offer`. Mời người kế chỉ khi slot còn `available` và còn ít nhất 30 phút. Chạm một đầu không tính trùng giờ. | Thực thi các nhánh đó. | AC-04.4. `api.md` bảng 409 «Không nhận chấp nhận». Người quyết câu 2. |
| US-04, AC-04.5 | Không khoanh bằng số giây. Không dựng hai đề xuất `open` trên một slot. Hai request chấp nhận cùng một đề xuất `open`: lời ghi trước thành `accepted` và có lịch, lời sau 409 «Đề xuất đã kết thúc». Một lời chấp nhận chạy cùng HT-API-12 trên slot còn `available`: cửa SR01 và câu 6. | Thực thi hai cửa đã chốt. | Task T08. Người quyết câu 6. SR01. WL-BR-35. |
| US-04, AC-04.6 | Thiếu `choice` hoặc giá trị lạ: đề xuất vẫn `open`, không tạo lịch, không suy ra chấp nhận. Cửa này là T16. T08 không nhận lựa chọn đã bị loại. | Không suy ra chấp nhận. | AC-04.6. Task T16. |
| US-04, AC-04.7 | Slot, bác sĩ, chuyên khoa hoặc bệnh nhân không còn thật, hoặc slot không còn trống: không tạo lịch, `closed`, `closed_reason` `not_valid`, 409 «Không còn hiệu lực». Không mời khi slot không còn trống. | Thực thi. | AC-04.7. WL-BR-30. |
| US-04, AC-04.8 | Đã có lịch đang hoạt động trên đúng slot: `closed`, `closed_reason` `already_on_slot`, không lịch thứ hai, lịch đang có giữ nguyên, không mời người kế, 409 «Không nhận chấp nhận». | Thực thi. | AC-04.8. WL-BR-34. `api.md`. |
| US-04, AC-04.9 | Người gọi không phải bệnh nhân của đề xuất, kể cả nhân viên: 403 «Không đủ quyền». Đề xuất không đổi. Không tạo lịch. Chưa đăng nhập là 401 của `demoAuth` ở route. | Kiểm chủ trong service. | AC-04.9. `api.md`. SR09. Traceability WL-BR-21: vế trả lời thay bị bỏ. |

Trong request này, nếu đề xuất còn `open` mà thời điểm hiện tại đã qua `expires_at`: thành `expired`, phép chọn người kế theo AC-10.5, lựa chọn không thành chấp nhận, 409 «Đã hết hạn». Căn cứ: `api.md` đoạn sau bảng lỗi. SR04.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T08 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-20 | Chấp nhận trong hạn tạo lịch mới `booked` chờ xác nhận, hình thức đúng đề xuất, slot `booked`, gỡ đúng dòng đích. Đây là tạo lịch mới, không phải đổi lịch. Không đi qua `bookAppointment`. | Gọi `appointmentRepository.create` và `slotRepository.updateStatus`. Không gọi `appointmentService`. | WL-BR-20. Task T08. HT-BR-06 phần đường riêng. |
| WL-BR-06 trên hình thức | Không đổi `type` lúc nhận. Giá trị lạ không bị sửa thành `in_person` trên đường này. | Ghi `type` lấy từ đề xuất. | WL-BR-18. HT-BR-06. |
| Thứ tự trong một giao dịch | Khóa slot, khóa các lịch đang hoạt động của bệnh nhân để so trùng giờ, cập nhật có điều kiện đề xuất `open`, ghi lịch, chuyển slot sang `booked`, gỡ đúng dòng chờ, ghi một tin bệnh nhân và một tin nhân viên, rồi commit. | Đúng thứ tự đó. | Task T08. Blueprint mục Đồng thời. |
| Thứ tự khóa | `slots` trước `appointments`. Không sửa F-2 của `cancelAppointment`. | Giữ. | Blueprint. SR02. |
| Vi phạm `one_active_appointment_per_slot` | Rollback, không trả câu PostgreSQL. Sau rollback, giao dịch mới khóa đúng slot. Chỉ khi slot đã có lịch đang hoạt động thì đề xuất `open` thành `closed` với `not_valid`, không mời người kế, rồi 409 «Suất đã có người nhận». Giao dịch đóng không commit thì vẫn câu 409 đó. | Thực thi cửa SR01. | Task T08. Người quyết câu 6. SR01 cách giảm. |
| Update không trả dòng | Không mời người kế, không lịch, không tin của lượt đó. Lời sau trên đề xuất đã `accepted` là 409 «Đề xuất đã kết thúc». | Dừng. | SR04. Task T08. |
| WL-BR-31 | Các lý do AC-04.4 đóng đề xuất và không tạo lịch. Mời người kế chỉ khi slot còn `available` và còn ít nhất 30 phút. | Gọi T05 trong điều kiện đó. | WL-BR-31. `api.md` cột «Mời người kế». |
| WL-BR-36 | Đúng một tin bệnh nhân và một tin nhân viên khi chấp nhận thành. Không tin bác sĩ. Tin `recorded`. | Ghi hai tin. | WL-BR-36. AC-04.1. |
| HT-BR-07, HT-BR-08 | Một slot một lịch đang hoạt động. Đường đặt thường giữ nguyên. | Dùng lại chỉ mục. Không sửa `bookAppointment`. | HT-BR-07. Người quyết câu 6: nếu chấp nhận ghi lịch trước, HT-API-12 giữ câu 409 của đường đặt cũ. |

`appointmentRepository.create` đang ghi `status` `booked` và `type` truyền vào. T08 truyền `type` của đề xuất. Căn cứ: `appointmentRepository.js` hàm `create`. WL-BR-20.

## Giao diện

Không có thành phần giao diện. Căn cứ: task T08, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T08 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `POST /api/waitlist-offers/:id/respond` | Nhánh chấp nhận. 200: `data.offer.status` là `accepted`. `data.appointment` gồm `id`, `status` `booked`, `type`, `slotId`, `date`, `startTime`, `endTime`, `doctorName`, `specialization`. Không số điện thoại, không mật khẩu. | Hàm trả các trường đó. Route T16 bọc `data`. | `api.md`. SR10. |
| `confirmAppointment` | Lịch `booked` đi vào đường xác nhận đang có. T08 không gọi xác nhận và không tạo tin lúc xác nhận. | Dùng lại đường cũ, không sửa. | Blueprint hàng `confirmAppointment`. HT-BR-10. WL-BR-37. |
| Phép so T06 và phép chọn T05 | Gọi trong cùng request khi quá hạn hoặc khi nhánh AC-04.4 được mời người kế. | Gọi. Không sửa luật hai hàm đó. | Task T08. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T08 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `appointments` | Thêm một dòng `booked` khi chấp nhận thành. | Ghi qua `appointmentRepository.create`. | Task T08. |
| `slots.status` | Sang `booked` khi chấp nhận thành. | Gọi `slotRepository.updateStatus`. | WL-BR-20. |
| `waitlist_offers` | `open` sang `accepted`, hoặc sang `expired`, hoặc sang `closed` với một trong các `closed_reason` đã nêu. | Cập nhật có điều kiện từ `open`. | `api.md`. Blueprint bảng chuyển. |
| `waitlist_entries` | Gỡ đúng dòng đích thành `removed`. Dòng đích khác vẫn `active`. | Cập nhật một dòng. | AC-04.1. |
| `waitlist_messages` | Hai tin khi chấp nhận thành. | Ghi. | WL-BR-36. |

## File mã cần đọc

| File | Liên quan tới T08 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/appointmentService.js` | `bookAppointment` khóa slot rồi ghi lịch. `cancelAppointment` khóa lịch rồi mới slot. T08 không sửa hai hàm và không gọi chúng. | Không sửa. | Task T08. SR02. |
| `src/repositories/appointmentRepository.js` | `create`, `findForUpdate`, `findDetailedById`. | Gọi `create` và khóa. Không trả thẳng `findDetailedById` vì có `patientPhone`. | Blueprint. SR10. |
| `src/repositories/slotRepository.js` | `findForUpdate`, `updateStatus`. | Gọi. Không sửa. | Blueprint. |
| `src/services/waitlistService.js` | Chỗ luật chấp nhận. | Đổi. | Task T08. |

## Quy ước và ràng buộc áp vào T08

| Thông tin | Liên quan tới T08 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III | Không gọi `appointmentService`. Được gọi repository. | Giữ. | Nguyên tắc III. Blueprint phương án 2. |
| Nguyên tắc V | Đổi `slots.status` trong giao dịch, khóa dòng trước. Chỉ mục một lịch đang hoạt động là lớp cuối. | Áp vào giao dịch chấp nhận và giao dịch đóng sau rollback. | Nguyên tắc V. SR01. |
| Nguyên tắc I | HT-API-12 giữ nguyên. Nếu chấp nhận ghi trước, 409 của đường đặt cũ giữ nguyên. | Không sửa `bookAppointment`. | Người quyết câu 6. |
| Nguyên tắc II, VIII | Không thư viện. Không test ở task này. Ca chấp nhận là T27. | Giữ. | Task-plan. |
| Lỗi tiếng Việt | Vi phạm chỉ mục và lỗi khác thoát khỏi service là `httpError` tiếng Việt, không kèm tên bảng, tên ràng buộc, hay `error.message`. | Câu và mã nhận lỗi nằm ở mục Người chốt. | Blueprint mục Đồng thời. SR02. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T08: T05 và T06. T16 gắn route.

Rủi ro đã có, không mở thành việc mới:

| Thông tin | Liên quan tới T08 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| SR02 | F-2 và giao dịch chấp nhận có thể chờ nhau. Không sửa F-2, không đảo thứ tự khóa. Deadlock phía chờ thành `httpError` tiếng Việt. HT-GAP-06 trên đường hủy cũ nằm ngoài lượt này. | Không sửa `cancelAppointment`. | SR02. |
| SR01 | Lệnh đóng nằm trong giao dịch vừa rollback thì không còn. Cửa đã chốt là giao dịch mới sau rollback. | Làm đúng cách giảm đã có dấu. | SR01. Người quyết câu 6. |

## Người chốt

Dấu của người dùng, 2026-12-09. Ba mục mở của bản nháp. `error.message` không bao giờ vào JSON.

| # | Lời |
| --- | --- |
| 1 | Khóa nhiều lịch bằng `lockActiveAppointmentsByPatient` của T02, sau `slotRepository.findForUpdate` của đúng slot. Không khóa lịch trước slot. Không sửa `appointmentRepository.findForUpdate`. Không thêm câu SQL. |
| 2 | Deadlock PostgreSQL là `error.code === '40P01'`. Rollback giao dịch đang mở, rồi 409 «Thao tác xung đột, hãy thử lại». Không sửa `cancelAppointment`. Lỗi khác không có `statusCode`: rollback, rồi 500 «Lỗi máy chủ». Hai câu này không kèm tên bảng, tên ràng buộc, hay `error.message`. |
| 3 | Vi phạm chỉ mục là `error.code === '23505'`. `error.constraint === 'one_active_appointment_per_slot'`: rollback, rồi giao dịch mới đóng đề xuất còn `open` thành `closed` với `not_valid` bằng `updateOfferIfOpen`, rồi 409 «Suất đã có người nhận». Hai chỉ mục `one_open_offer_per_patient` và `one_open_offer_per_slot`: rollback, không tạo thêm đề xuất, 409 «Đề xuất đã kết thúc». Hợp đồng không có câu riêng cho hai chỉ mục đó; câu này là câu 409 đã có khi không giữ được đề xuất `open`. Hai chỉ mục dòng chờ giữ câu của T03. Tên constraint không vào câu trả. |
