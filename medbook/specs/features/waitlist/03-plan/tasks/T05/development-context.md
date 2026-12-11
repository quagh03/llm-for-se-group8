Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T05

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T05 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Bốn mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T05, `blueprint.md` mục Phép chọn và mục Đồng thời, `api.md` các kind tin, `business-rules.md` các mã được bảng dưới trỏ, `traceability.md` mục Người quyết câu 1, câu 2, câu 3, `security-reliability-review.md` SR04 về câu update.

T05 thêm một hàm phép chọn trong `waitlistService`. Mỗi lần gọi, trong giao dịch đã khóa slot theo thứ tự blueprint, tạo nhiều nhất một đề xuất `open`. Vế «không hiện giờ trống» của AC-10.1 không thuộc hàm này.

## Story và tiêu chí

| Thông tin | Liên quan tới T05 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-10, AC-10.3 | Khớp đích: dòng một bác sĩ chỉ với slot của bác sĩ đó; dòng một chuyên khoa với slot của bác sĩ thuộc chuyên khoa đó. Người không khớp không vào tập. | Thực thi trong phép chọn. | AC-10.3. WL-BR-12. Blueprint bảng phép chọn. |
| US-10, AC-10.4 | Cùng mức: phút làm tròn xuống, rồi `recorded_at` sớm hơn, rồi `patient_id` nhỏ hơn. Chênh dưới một phút thì bằng nhau. Không có điểm số riêng. | Thực thi thứ tự. | AC-10.4. WL-BR-11, WL-BR-13. |
| US-10, AC-10.7 | Sắp gửi, lần đầu hoặc lần sang người kế: ngày trong quá khứ hoặc đã qua giờ bắt đầu thì không tạo đề xuất, kind `past_start`, câu «suất không được mời vì đã qua giờ bắt đầu». Dưới 30 phút: kind `under_30`, câu «suất không được mời vì còn dưới 30 phút». Không dùng câu dưới 30 phút cho hai trường hợp đầu. Không dùng hai câu của US-11 cho dưới 30 phút. Slot vẫn `available`. | Trả kind và câu đã chốt. Không tạo đề xuất của lượt đó. | Task T05. Người quyết câu 3. AC-10.7. WL-BR-02. |
| US-10, AC-10.10 | `type` không phải `in_person` và không phải `online`: không đề xuất, không lịch. Kind `invalid_type`. Không sửa thành `in_person`. Bệnh nhân không có tin. | Trả kind đó. | AC-10.10. WL-BR-16. `api.md`. |
| US-10, AC-10.11 | Giờ kết thúc trước giờ bắt đầu, hoặc chồng giờ với slot khác của cùng bác sĩ: không đưa vào chọn. Kind `invalid_slot`. Danh sách chờ không đổi. Bệnh nhân không có tin. Chạm đúng một đầu không tính chồng. | Thực thi phép so đã chốt. | AC-10.11. Người quyết câu 2. WL-BR-03. |
| US-10, AC-10.12 | Mức ngoài `urgent`, `high`, `normal`: bỏ qua dòng, dòng vẫn nằm, lần chọn không dừng. | Bỏ qua trong lần này. | AC-10.12. WL-BR-10. |
| US-10, AC-10.13 | Slot, bác sĩ, chuyên khoa hoặc bệnh nhân không còn thật, hoặc slot không còn `available`: không chọn ai, không tạo đề xuất. Kind `invalid_target`. | Trả kind đó. | AC-10.13. WL-BR-17. |
| US-10, AC-10.14 | Lịch đang hoạt động trùng khoảng giờ: bỏ qua, xét người kế, không dời lịch cũ. Chạm đúng một đầu không tính trùng. Lịch kết thúc đúng giờ bắt đầu của suất thì không bỏ vì trùng giờ. | Thực thi. | AC-10.14. Người quyết câu 2. WL-BR-33. |
| US-10, AC-10.15 | Đang có đề xuất `open` khác: bỏ qua, đề xuất cũ giữ nguyên. | Bỏ qua. | AC-10.15. WL-BR-15. |
| US-10, AC-10.16 | Đang có lịch đang hoạt động trên đúng slot: không tạo đề xuất, không lịch mới, không xét người kế, không tin `no_candidate`, không tin `exhausted`. | Dừng lượt chọn đó. | AC-10.16. Người quyết câu 1. WL-BR-34. |
| US-10, AC-10.18 | Thiếu mức (`null`) coi là Thường và vẫn xét. | Coi là `normal` lúc so. Không ghi đè `null` thành `normal`. | AC-10.18. WL-BR-10. Blueprint cột `priority`. |
| US-11, AC-11.1 | Không còn người khớp hoặc không còn người phù hợp, và chưa phải trường hợp đã xét hết: không đề xuất. Kind `no_candidate`, câu «không có người chờ phù hợp». Bệnh nhân trong danh sách không có tin. | Ghi tin nhân viên. | AC-11.1. WL-BR-14. Blueprint bảng phép chọn. |
| US-11, AC-11.2 | Mọi người khớp đích đã từ chối hoặc quá hạn với slot này, không còn chấp nhận đang hiệu lực: không đề xuất, không lịch. Kind `exhausted`, câu «đã xét hết danh sách, không ai nhận». | Ghi tin nhân viên. | AC-11.2. WL-BR-26. |
| AC-10.1, phần một đề xuất | Tập còn người: đúng một đề xuất `open` cho người đứng đầu. Hạn lúc tạo cộng 15 phút. `type` bằng `type` của lịch vừa hủy. Hai tin `recorded`. Dòng chờ chưa gỡ. Không đổi `slots.status`. | Ghi một đề xuất và tin. | Task T05, cột Dữ liệu. WL-BR-18, WL-BR-27, WL-BR-36. Blueprint bước 7 và 8. |

AC-10.1 vế giờ trống và AC-10.17 không thuộc hàm này. Căn cứ: task T05. Task-plan mục Ngoài task.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T05 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-02 | Mỗi lần định gửi, kể cả sang người kế, còn ít nhất 30 phút. Ngày trong quá khứ hoặc đã qua giờ bắt đầu thì không mời. Slot để trống cho đặt thường bằng cách không đổi `slots.status`. | Thực thi trước khi tạo đề xuất. | WL-BR-02. Người quyết câu 3. |
| WL-BR-12, WL-BR-13 | Loại người không khớp đích trước. Rồi Khẩn, Ưu tiên, Thường, rồi phút, rồi `recorded_at`, rồi `patient_id`. Không xếp lại lịch người khác. | Thực thi thứ tự. | WL-BR-12, WL-BR-13. |
| WL-BR-19 | Hạn là lúc tạo cộng 15 phút. Đúng thời điểm hết hạn vẫn còn trong hạn là phép so của T06, không phải phép tạo hạn. | Ghi `expires_at` là lúc tạo cộng 15 phút. | WL-BR-19. Blueprint phép chọn. |
| WL-BR-23, WL-BR-24 | Đã từ chối hoặc đã quá hạn với đúng slot này thì không vào tập. | Loại khỏi tập. | Blueprint hàng «Đã từ chối hoặc đã quá hạn với đúng slot này». |
| RV12 | `date`, `start_time`, `end_time` của slot là giờ tường Việt Nam. Giờ hiện tại của phiên đổi sang UTC+7 rồi trừ với giờ tường. Không cộng 7 giờ vào cột slot. Còn ít nhất 30 phút nghĩa là phần thời gian từ hiện tại đến giờ bắt đầu lớn hơn hoặc bằng 30 phút. | Dùng cách so đó. | Task T05. Blueprint phép chọn. Impact-analysis hàng RV12. |
| Người quyết câu 2 | Trùng khi giờ bắt đầu của khoảng này đứng trước giờ kết thúc của khoảng kia, và ngược lại. | Dùng phép so đó cho AC-10.11 và AC-10.14. | Người quyết câu 2. |
| WL-BR-36, WL-BR-37 | Khi mời được: một tin bệnh nhân đủ mục WL-BR-18, một tin nhân viên là đã mời ai. Không SMS, email, tin bác sĩ. Tin do hàm tạo là `recorded`. | Ghi hai tin `recorded`. Không cột số điện thoại. | WL-BR-36, WL-BR-37. Người quyết câu 5. Blueprint bước 8. |
| WL-BR-18 | Đề xuất giữ bệnh nhân, bác sĩ, chuyên khoa, ngày, giờ bắt đầu, giờ kết thúc, hình thức của lịch vừa hủy, hạn. Bệnh nhân không đổi hình thức lúc nhận là việc T08. | Ghi các cột đó lúc tạo. | WL-BR-18. |
| Thứ tự khóa | Slot bằng `slotRepository.findForUpdate`, rồi lịch khi cần bằng `appointmentRepository.findForUpdate`, rồi cập nhật đề xuất có điều kiện. Không khóa `appointments` trước `slots`. | Gọi đúng thứ tự khi giao dịch có khóa. | Blueprint mục Đồng thời. Task T05. |
| SR04 | Câu cập nhật không trả dòng thì không đề xuất kế, không lịch, không tin của lượt đó. | Dừng khi `returning` không có dòng. | Task T06 cũng dùng luật này. Blueprint và SR04 áp cho mọi nhánh so hạn và cập nhật có điều kiện. Task T05 nêu câu cập nhật trong giao dịch. |

`closed` không tính là từ chối. Người `declined` hoặc `expired` với đúng slot không được đề xuất mới cho slot đó. Căn cứ: blueprint sau bảng chuyển đề xuất.

WL-BR-15 còn chữ «bị thu hồi». Traceability: sự kiện thu hồi nằm ở WL-BR-29, đã bỏ. T05 chỉ bỏ qua đề xuất `open` khác. Không thêm trạng thái thu hồi.

## Giao diện

Không có thành phần giao diện. Căn cứ: task T05, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T05 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Hàm phép chọn | Trả đề xuất hoặc một kind tin cho nhân viên. Kind: `no_candidate`, `exhausted`, `under_30`, `invalid_type`, `invalid_slot`, `invalid_target`, và `past_start`. | Thêm hàm. | Task T05, cột Hợp đồng. |
| Câu đã có chữ | `no_candidate`: «không có người chờ phù hợp». `exhausted`: «đã xét hết danh sách, không ai nhận». `under_30`: «suất không được mời vì còn dưới 30 phút». `past_start`: «suất không được mời vì đã qua giờ bắt đầu». `invalid_slot`: «suất không hợp lệ vì giờ ngược hoặc chồng giờ». | Dùng các câu đó. | Blueprint đoạn sau bảng tin và hàng AC-10.11. Người quyết câu 3. |
| `invalid_type` | «suất không được mời vì hình thức không hợp lệ». | Dùng câu đã chốt ở mục Người chốt. | AC-10.10. WL-BR-16. |
| `api.md` bảng activations | Danh sách kind của nhân viên khi không tạo đề xuất chưa có `past_start`. Lời hiện thực lấy Người quyết câu 3. | Thêm kind đã chốt. Không sửa file `api.md`. | Task-plan đoạn đầu. Người quyết câu 3. |
| `appointmentService`, `bookAppointment` | Không gọi. Không đi qua đặt thường. | Không gọi. | Blueprint: service không gọi service. Task-plan mục Ngoài task. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T05 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Dòng `active` | Đọc để lập tập. Không gỡ dòng khi tạo đề xuất. | Đọc. | Task T05. Blueprint bước 7. |
| `waitlist_offers` | Ghi nhiều nhất một dòng `open`. `source_appointment_id` là lịch đã mở chuỗi. `entry_id` trỏ dòng lúc mời. Ảnh `doctor_id`, `specialization_id`, ngày, giờ, `type` lúc tạo. | Ghi khi mời được. | Blueprint `waitlist_offers`. WL-BR-18. |
| `waitlist_messages` | Ghi tin `recorded` khi mời được, và tin nhân viên khi không gửi theo kind ở trên. Không có cột câu. Kind là mã đã chốt ở T01. | Ghi dòng tin. | Ngữ cảnh T01 bảng `waitlist_messages`. WL-BR-36. |
| `slots.status` | Không đổi trong giao dịch tạo đề xuất. | Không gọi `updateStatus`. | Task T05. Blueprint mục Đồng thời. |
| Lịch đang hoạt động | Đọc để bỏ trùng giờ và để dừng khi đã có lịch trên đúng slot. Không sửa lịch. | Đọc. | AC-10.14, AC-10.16. |

## File mã cần đọc

| File | Liên quan tới T05 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/waitlistService.js` | Chỗ thêm hàm. | Đổi. | Task T05. |
| `src/repositories/slotRepository.js` | `findForUpdate(client, slotId)` trả `id`, `status`. | Gọi khi khóa. Không sửa. | Blueprint thứ tự khóa. |
| `src/repositories/appointmentRepository.js` | `findForUpdate` khóa một lịch theo id. `findDetailedById` trả cả `patientPhone`. | Gọi khóa khi cần. Không trả nguyên bản ghi này ra tin. Không sửa file. | Blueprint. SR10. |
| `src/db/pool.js` | `getClient` để mở giao dịch. | Dùng lại. | Blueprint. |
| Ngữ cảnh T02 | `listActiveEntries`, `findSlotRow`, `listSlotsByDoctor`, `listActiveAppointmentsByPatient`, `listActiveAppointmentsOnSlot`, `findOpenOfferByPatientId`, `listDeclinedOrExpiredForPatientSlot`, `insertOffer`, `insertMessage`, `updateOfferIfOpen`. | Gọi. Không viết SQL trong service. | Ngữ cảnh T02 mục Người chốt. |

## Quy ước và ràng buộc áp vào T05

| Thông tin | Liên quan tới T05 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III, IV, V | Luật trong service. SQL tham số ở repository. Khóa slot trước lịch. Cập nhật đề xuất có điều kiện. | Áp vào hàm. | Ba nguyên tắc. Blueprint mục Đồng thời. |
| Nguyên tắc II | Không `setInterval`, không thư viện, không việc nền. | Không thêm. | Nguyên tắc II. WL-BR-19. |
| Nguyên tắc I | Không sửa `listAvailable`, `bookAppointment`, HT-API-07, HT-API-08, HT-API-12. | Không sửa. | Task-plan mục Ngoài task. |
| Nguyên tắc VII | Câu kind chưa có chữ thì không tự đặt. | Người chốt đã trả lời hai câu còn thiếu. | Nguyên tắc VII. |
| Nguyên tắc VIII | Không thêm test. | Không thêm. | Task-plan. |
| PostgreSQL UTC, cột giờ không múi | Không cộng 7 giờ vào cột. | Giữ kiểu cột. | Impact-analysis hàng RV12. Ràng buộc kỹ thuật, HT-GAP-23 được impact nhắc. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T05: T02. T06, T08, T09, T10 gọi hàm này và không thuộc việc viết các luật đó.

Rủi ro đã có:

| Thông tin | Liên quan tới T05 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Update không trả dòng mà vẫn mời người kế thì đụng `one_open_offer_per_slot` và rollback. | Dừng khi không có dòng trả về. | Không ghi đề xuất của lượt đó. | SR04. |
| Lần gọi lại kích hoạt khi chưa có chuỗi chạy phép chọn trên dữ liệu lúc gọi, không trên dữ liệu lúc hủy. | Hàm không giữ bản người của thời điểm hủy. Không thêm bản ghi lựa chọn dở. | Không thêm bảng. | SR mục 1.5, đoạn sau SR11: «Lượt này không thêm bản ghi đó.» |

## Người chốt

Dấu của người dùng, 2026-12-09. Bốn mục mở của bản nháp. Bảng tin không thêm cột câu. Hợp đồng tin trong `api.md` không thêm trường chữ. Câu tiếng Việt là nghĩa của `kind`, hiện ở vùng xem T17 và T18.

| # | Lời |
| --- | --- |
| 1 | Kind `invalid_target` một câu: «suất không được mời vì đích hoặc suất không còn dùng được». Câu này gói các điều AC-10.13 và chữ của WL-BR-17, vì kind chỉ có một mã. Không tách năm câu, không thêm kind. |
| 2 | Kind `invalid_type` một câu: «suất không được mời vì hình thức không hợp lệ». Cùng kiểu câu với `under_30` và `past_start`, lấy cụm đã có trong AC-10.10 và WL-BR-16. |
| 3 | So trùng giờ bệnh nhân dùng `listActiveAppointmentsByPatient`, không `for update`. So chồng slot cùng bác sĩ dùng `listSlotsByDoctor`. Suất đang chọn đọc bằng `findSlotRow` sau `slotRepository.findForUpdate`. Lịch trên đúng slot dùng `listActiveAppointmentsOnSlot`. Không thêm câu SQL ngoài T02. |
| 4 | Khi mời được, ghi hai tin `kind` `invited`, `status` `recorded`. Tin bệnh nhân có `patient_id` và `offer_id`. Tin nhân viên có `offer_id`, `patient_id` null. Không ghi câu vào bảng. Response của phép chọn trả đề xuất và tin đúng trường `api.md`. Câu nhân viên «Đã mời {patientName}» ghép ở view từ `patientName` của đề xuất, không phải cột mới. `patientName` lấy lúc đọc bằng `listOffersForRead`. |

Giờ so với suất, một hàm trong `waitlistService.js`, không file mới, không thư viện. Lấy giờ tường Việt Nam của thời điểm hiện tại bằng `Intl.DateTimeFormat` với `timeZone: 'Asia/Ho_Chi_Minh'`. Ghép với `date` và `start_time` của suất, cũng là giờ tường, không cộng 7 giờ vào cột. Đã qua giờ bắt đầu hoặc ngày trong quá khứ: `past_start`, xét trước. Còn lại mà khoảng tới giờ bắt đầu nhỏ hơn 30 phút: `under_30`. Lớn hơn hoặc bằng 30 phút thì còn đủ giờ. So `expires_at` là so mốc tuyệt đối trong JavaScript, không gọi `now()` của PostgreSQL. Hạn mới là thời điểm đó cộng 15 phút, truyền vào `insertOffer`.

`findSlotRow` không có slot, hoặc `doctor_exists` null, hoặc `specialization_exists` null, hoặc bệnh nhân của lịch nguồn không còn, hoặc `status` slot khác `available`: không tạo đề xuất, kind `invalid_target`, một tin nhân viên. Không xét người kế.
