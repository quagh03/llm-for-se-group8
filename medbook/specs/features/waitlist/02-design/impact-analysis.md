Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Phân tích tác động

> **Bước:** B1 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Xác nhận:** người dùng, 2026-12-08
> **Vai:** Người thiết kế. Chưa chọn giải pháp.
> **Nguồn đã đọc:** `prioritized-backlog.md` (Must = US-01 … US-11), `user-stories.md`, `acceptance-criteria.md`, `business-rules.md`, `requirement-review.md` (quyết định đã nhận), `10-nguyen-tac-va-rang-buoc.md`, `01-pham-vi-va-boi-canh.md`, `02-quy-tac-nghiep-vu.md`, `08-khoang-trong.md`, `src/`, `public/js/`, `tests/api.test.js`
> Loại ở bảng là chỗ story chạm thành phần đang có. Nguyên tắc I vẫn cấm sửa request, response và mã lỗi của 16 endpoint đang chạy. Dòng nào nêu nguyên tắc I là va chạm, không phải việc được làm trên endpoint đó.

## Ngữ cảnh đã chọn

### Story và tiêu chí Must

Tập Must đã chốt: US-01 … US-11. US-12 và US-16 là Should. US-13 … US-15 là Could. Bảng dưới không xét ba mức đó.

| Story | Tiêu chí | Việc nhìn thấy được |
| --- | --- | --- |
| US-01 | AC-01.1 … AC-01.6 | Bệnh nhân tự ghi một đích (một bác sĩ hoặc một chuyên khoa), mức Thường, mốc lúc ghi. Trùng đích thì từ chối. Không ghi hộ người khác. |
| US-02 | AC-02.1 … AC-02.3 | Bệnh nhân gỡ dòng của mình. Lần chọn sau không xét dòng đã gỡ. |
| US-03 | AC-03.1 … AC-03.5 | Bệnh nhân thấy dòng và đề xuất của mình, hạn, kết cục. Tin chưa tới không đổi hạn. |
| US-04 | AC-04.1 … AC-04.9 | Chấp nhận trong hạn tạo lịch `booked`, đúng hình thức trên đề xuất, gỡ đúng dòng chờ. Hai lời chấp nhận: một lịch. |
| US-05 | AC-05.1 … AC-05.4 | Từ chối trong hạn, dòng chờ còn, không mời lại đúng suất, không tạo lịch. |
| US-06 | AC-06.1 … AC-06.5 | Nhân viên ghi giúp một bệnh nhân có sẵn vào một đích. |
| US-07 | AC-07.1 … AC-07.3 | Nhân viên gỡ bất kỳ dòng chờ. |
| US-08 | AC-08.1 … AC-08.3 | Nhân viên gán Khẩn, Ưu tiên hoặc Thường trên dòng chờ. Bệnh nhân không tự gán Khẩn hay Ưu tiên. |
| US-09 | AC-09.1 … AC-09.4 | Nhân viên thấy mọi dòng và mọi đề xuất. Bệnh nhân không thấy của người khác. |
| US-10 | AC-10.1 … AC-10.18 | Hủy lịch đang hiệu lực, còn đủ 30 phút, thì mời đúng một người. Quá hạn hoặc từ chối thì sang người kế. Suất đang mời không hiện giờ trống và không đặt theo luồng thường. Thêm slot và mở chặn không mời. |
| US-11 | AC-11.1 … AC-11.3 | Nhân viên thấy «không có người chờ phù hợp» hoặc «đã xét hết danh sách, không ai nhận». Hai câu không hiện khi còn đề xuất chưa kết thúc. |

Quyết định A5 đã nhận, chưa viết lại vào tiêu chí hoặc vào WL-BR. Bảng đọc theo các quyết định này, không thêm câu Then mới: RV02 (hủy vẫn để slot `available`; suất đang mời trả 409 «Khung giờ đã được đặt»), RV03 (so hạn trong request đụng đề xuất hoặc suất đang mời), RV04 (hai lời chấp nhận khi suất chưa có lịch đang hoạt động), RV05 (gỡ dòng đang giữ đề xuất thì đóng đề xuất và xét người kế), RV06 (tin là bản ghi tách khỏi đề xuất), RV08 (mời người kế chỉ khi còn đủ 30 phút; dưới 30 phút có câu riêng), RV09 (hạ Khẩn thì đề xuất đầu thuộc dòng Ưu tiên còn lại), RV10 (nhân viên ghi giúp không gửi mức thì lưu Thường), RV12 (cột giờ slot là giờ tường Việt Nam), RV13 (chỉ mục và giao dịch, API mới không trả số điện thoại và mật khẩu, lỗi mới không lộ SQL).

### Quy tắc liên quan

Luồng đang chạy phải giữ: HT-BR-01 … HT-BR-04 (cửa đăng nhập và vai), HT-BR-05 … HT-BR-08 (đặt, một slot một lịch đang hoạt động, đặt đồng thời), HT-BR-09 … HT-BR-10 (hủy, xác nhận), HT-BR-11 … HT-BR-13 (ai thấy lịch nào, giờ trống, tìm bác sĩ), HT-BR-14 … HT-BR-16 (thêm slot, sửa slot, chặn giờ).

Luật chờ đụng các luồng đó: WL-BR-01, WL-BR-02, WL-BR-05, WL-BR-07, WL-BR-09, WL-BR-13, WL-BR-16, WL-BR-19, WL-BR-20, WL-BR-28, WL-BR-33, WL-BR-35, WL-BR-36, WL-BR-39.

### Thành phần và hợp đồng đang có sẽ đụng

- Hủy và đặt: `appointmentService.cancelAppointment`, `bookAppointment`, `confirmAppointment`. Hợp đồng HT-API-12, HT-API-15, HT-API-16.
- Giờ trống và slot: `slotRepository.listAvailable`, `listAvailableByDoctor`, `slotService.createSlot`, `updateSlot`. Hợp đồng HT-API-06, HT-API-07, HT-API-08, HT-API-09, HT-API-10, HT-API-11.
- Màn đang chạy: `patient.js` (tìm bác sĩ, khung giờ, lịch của tôi), `staff.js` (lịch hẹn, lịch làm việc). Sau hủy, `main.js` tải lại bác sĩ và lịch của bệnh nhân, hoặc lịch hẹn và slot của nhân viên.
- Dữ liệu: `patients`, `doctors`, `specializations`, `slots` (`available` \| `booked`), `appointments` (`booked` \| `confirmed` \| `cancelled`), chỉ mục `one_active_appointment_per_slot`. Không có bảng dòng chờ, đề xuất, hay tin.
- Cửa vào: `demoAuth`, `requireRole`. Lỗi: middleware trong `server.js`. Khởi tạo: `migrate.js`, `seed.js`.

### Ràng buộc liên quan

- Nguyên tắc I: 16 endpoint giữ request, response và mã lỗi. 14 test trong `tests/api.test.js` vẫn xanh.
- Nguyên tắc II: không thư viện runtime mới. Không có cron, hàng đợi, hay `setInterval`.
- Nguyên tắc III: route không chứa luật; service không gọi service khác; không sửa bốn route chỉ đọc đang gọi thẳng repository.
- Nguyên tắc IV: SQL tham số hóa, không ORM.
- Nguyên tắc V: đổi `slots.status` trong một giao dịch, khóa dòng trước khi đọc và ghi. Ràng buộc sống còn có chỉ mục duy nhất ở cơ sở dữ liệu.
- Quyền sở hữu nằm ở service. Lỗi mới bằng tiếng Việt, không lộ SQL. Nạp dữ liệu chạy lại được và không ghi đè dữ liệu đã tạo. Cột `slots.date`, `start_time`, `end_time` không có múi giờ; PostgreSQL chạy UTC (HT-GAP-23).

### Câu còn Open

Không còn câu Open. Q01–Q57 đều `Answered`. Không story Must nào phụ thuộc câu Open.

## Tác động

| Story hoặc tiêu chí | Thành phần đang có | Loại | Hợp đồng hoặc dữ liệu | Mức | Lý do |
| --- | --- | --- | --- | --- | --- |
| US-01 … US-11 | `demoAuth`, `authService.login`, HT-API-03 | Dùng lại | Header `X-Demo-User-Id`; thiếu hoặc sai thì 401 | Thấp | Mọi thao tác ngoài đăng nhập đã đi qua cửa này. Story không đổi email, mật khẩu, hay tập vai `patient` / `staff`. |
| US-01 AC-01.1 … AC-01.3; US-06 AC-06.1, AC-06.2 | `patients`, `doctors`, `specializations`; `GET /api/specializations`, `GET /api/doctors` | Dùng lại | Hồ sơ tên và số điện thoại; bác sĩ gắn một chuyên khoa | Thấp | Đích và bệnh nhân đã có trong seed. WL-BR-39 giữ hồ sơ và danh mục bác sĩ nguyên trạng. Không có cửa thêm bệnh nhân hay bác sĩ. |
| US-01 AC-01.4 … AC-01.6; US-06 AC-06.3, AC-06.5 | `requireRole`; kiểm chủ trong service, mẫu của `cancelAppointment` | Dùng lại | 403 «Không đủ quyền»; 401 khi thiếu người dùng | Thấp | Bệnh nhân chỉ ghi cho mình. Nhân viên ghi giúp. Người chưa đăng nhập dừng ở cửa demo. Không thêm vai. |
| US-01 AC-01.5; US-06 AC-06.4 | Không có bảng dòng chờ trong `migrate.js` | Thêm mới | Một bệnh nhân, đúng một đích, mức, mốc ghi nhận | Cao | Cùng đích còn dòng thì lần sau bị từ chối, mốc cũ giữ. RV13: hai ghi cùng lúc thì một lần thành, một lần bị từ chối, còn một dòng. Nguyên tắc V đòi chỉ mục duy nhất cho ràng buộc này, không chỉ kiểm trong service. |
| US-06 AC-06.1; RV10 | Cùng dữ liệu dòng chờ mới | Thêm mới | Mức Thường và mốc lúc ghi khi phiếu không kèm mức | Thấp | Khẩn và Ưu tiên không phát sinh lúc ghi. Hồ sơ `patients` không nhận mức. |
| US-02 AC-02.1 … AC-02.3; US-07 AC-07.1 … AC-07.3 | Không có thao tác gỡ dòng | Thêm mới | Một dòng chờ hết hiệu lực | Vừa | Then đã viết: lần chọn sau không xét dòng đã gỡ. Bệnh nhân chỉ gỡ dòng của mình; nhân viên gỡ mọi dòng. Quyền cùng kiểu với HT-BR-09. |
| US-02 AC-02.1; US-07 AC-07.1; RV05 | Chuỗi đề xuất của US-10, khóa dòng `slots` | Mở rộng | Đề xuất chưa kết thúc của đúng dòng bị gỡ | Cao | RV05 đã nhận, chưa viết vào hai AC: gỡ đúng dòng đang giữ đề xuất thì đóng đề xuất ngay, không tính là từ chối, không tạo lịch. Slot còn trống và còn ít nhất 30 phút thì mời người kế. Slot không còn trống thì không mời. Đụng cùng giao dịch slot với lúc hủy. HT-API-16 không đổi. |
| US-08 AC-08.1 … AC-08.3 | `patients` | Dùng lại | Không có cột mức trên hồ sơ | Thấp | Ba mức nằm trên dòng chờ. Bệnh nhân tự ghi và tự sửa không thành Khẩn hay Ưu tiên. |
| US-08 AC-08.1, AC-08.2; RV09 | Lần chọn của US-10 | Dùng lại luật chọn; chưa có chỗ ghi mức | Người nhận đề xuất đầu sau khi hủy | Vừa | Gán mức chỉ nhìn thấy khi US-10 chạy. RV09: dòng Khẩn vừa hạ xuống Thường thì đề xuất đầu thuộc dòng Ưu tiên còn lại. Hệ thống đang chạy không có lần chọn này. |
| US-03 AC-03.1, AC-03.3, AC-03.5 | `GET /api/my-appointments`, màn «Lịch của tôi» | Dùng lại | HT-API-13, lịch của đúng bệnh nhân | Thấp | Chỗ xem lịch giữ nguyên. Dòng chờ và đề xuất không nằm trong response lịch. |
| US-03 AC-03.1 … AC-03.3; US-09 AC-09.1, AC-09.2 | Không có màn chờ, không có bảng đề xuất | Thêm mới | Đích đang chờ; đề xuất gồm nội dung WL-BR-18 và kết cục | Vừa | Bệnh nhân chỉ thấy của mình. Nhân viên thấy mọi dòng và mọi đề xuất. Khối `appointmentSelect` đang kèm `patientPhone`. RV13: API mới và tin mới không trả số điện thoại và không trả mật khẩu. |
| US-03 AC-03.2; RV06 | Không có bảng tin | Thêm mới | Bản ghi tin tách khỏi đề xuất, trạng thái chưa tới | Vừa | Hạn đã ghi không đổi. Bệnh nhân vẫn thấy đề xuất, không có tin lỗi riêng. Bệnh nhân chưa mở ứng dụng không phải tin thất bại. Gửi lại thuộc US-16, ngoài tập Must. |
| US-03 AC-03.4; US-09 AC-09.3 | `demoAuth` | Dùng lại | 401 | Thấp | Chưa đăng nhập thì không xem. |
| US-09 | `GET /api/appointments`, `staff.js` màn lịch hẹn | Dùng lại | HT-API-14, kèm tên và số điện thoại | Thấp | Hợp đồng danh sách lịch của nhân viên giữ nguyên, kể cả số điện thoại. Danh sách đó không phải danh sách chờ. |
| US-03; US-09; AC-10.5; RV03 | Không có cron, hàng đợi, `setInterval` | Dùng lại | Không có hợp đồng nền | Cao | So hạn chạy trong request đụng đề xuất hoặc suất đang mời, gồm bệnh nhân mở chỗ của mình và nhân viên xem đề xuất. Qua hạn thì đề xuất thành quá hạn và có thể mời người kế trong chính request đó. Nguyên tắc II cấm thêm thư viện. Không có request thì chuỗi đứng. |
| US-04 AC-04.1, AC-04.2, AC-04.5 | `appointmentRepository.create`, `slotRepository.findForUpdate`, `updateStatus`, chỉ mục `one_active_appointment_per_slot` | Dùng lại | Lịch mới `booked`, slot `booked`, một lịch đang hoạt động mỗi slot | Cao | Cùng kiểu giao dịch khóa dòng của đường đặt và của HT-BR-07, HT-BR-08. RV04: hai lời chấp nhận khi suất chưa có lịch đang hoạt động; người ghi nhận trước có lịch; người kia không có lịch. Nguyên tắc V giữ khóa dòng và chỉ mục. |
| US-04 AC-04.1, AC-04.2 | `bookAppointment` | Dùng lại | HT-API-12; `type` khác `online` thành `in_person` | Thấp | Hợp đồng đặt thường giữ nguyên, gồm cách đổi hình thức. Chấp nhận là đường khác: lịch `booked`, hình thức đúng giá trị trên đề xuất. WL-BR-16 không sửa hình thức lạ thành trực tiếp trên đường đó. |
| US-04 AC-04.1 | `confirmAppointment`, HT-API-15 | Dùng lại | Chỉ `booked` sang `confirmed`; câu 409 đang có | Thấp | Lịch tạo bởi chấp nhận ở trạng thái đã đặt thì đường xác nhận đang có nhận. Story không sửa xác nhận và không gửi tin cho bác sĩ. |
| US-04 AC-04.1 | `GET /api/my-appointments`, `GET /api/appointments` | Dùng lại | Lịch mới nằm trong hai danh sách đang có | Thấp | Hai API trả mọi lịch khớp vai. Không thêm trường vào response. |
| US-04 AC-04.4, AC-04.8; AC-10.14 | Không có kiểm trùng giờ trong `appointmentService` | Thêm mới trên đường chờ | Đọc lịch đang hoạt động của bệnh nhân và khoảng giờ của slot | Vừa | HT-GAP-03: đặt thường vẫn cho hai lịch trùng giờ. AC-04.4 và AC-10.14 giữ luật đó trên HT-API-12. Trùng giờ lúc chọn thì xét người kế. Trùng giờ lúc chấp nhận thì không tạo lịch, không đổi lịch đang có. |
| US-04 AC-04.3, AC-04.6, AC-04.7, AC-04.9 | Không có đề xuất | Thêm mới | Trạng thái đề xuất; không có dòng `appointments` mới | Vừa | Quá hạn, phản hồi lạ, đích không còn, hoặc sai người: không tạo lịch. Người chưa đăng nhập nhận 401 của cửa demo. |
| US-05 AC-05.1, AC-05.2 | Không có đề xuất | Thêm mới | Đề xuất thành đã từ chối; dòng chờ còn | Vừa | Không tạo lịch, không đổi slot. Người đó không được xét lại đúng suất. Mời người kế thuộc US-10. RV08: chỉ mời khi lần gửi còn ít nhất 30 phút. |
| US-05 AC-05.3, AC-05.4 | `appointments`, `slots` | Dùng lại | Trạng thái lịch và slot đang có | Thấp | Từ chối đề xuất đã kết thúc không đổi lịch và không đổi slot. Suất không còn trống thì không mời thêm. |
| US-10 AC-10.1, AC-10.2, AC-10.8 | `appointmentService.cancelAppointment`; nút Hủy ở `patient.js` và `staff.js` | Mở rộng | HT-API-16: 200 và lịch `cancelled`; 404, 409, 403 giữ câu hiện có. Giao dịch khóa dòng lịch, slot về `available` | Cao | Hủy lịch đã đặt và lịch đã xác nhận đều là cửa kích hoạt khi lệnh hủy thành công. Chọn một người và tạo một đề xuất nằm sau kết quả đó. Hủy không thành thì không chọn người. Request rỗng, mã lỗi và body lịch đã hủy giữ nguyên theo nguyên tắc I. Service không gọi service khác; route hủy không chứa luật. |
| US-10 AC-10.1; RV02 | `slots.status`, CHECK `available` \| `booked` | Dùng lại | Không thêm giá trị trạng thái | Cao | Hủy thành công vẫn ghi `available`. Suất đang có đề xuất chưa kết thúc không chuyển sang `booked` khi chưa có lịch, nên không rơi vào nút mở lại của HT-BR-15. |
| US-10 AC-10.1; AC-11.3 | `listAvailableByDoctor`, `listAvailable`; HT-API-07, HT-API-08 | Mở rộng | Response hiện là mọi slot `available` có `date >= current_date` | Cao | Then đòi suất có đề xuất chưa kết thúc vắng mặt trong hai danh sách này. Sửa bộ lọc làm đổi response. Nguyên tắc I cấm đổi response. Test «cancel appointment returns its slot to available» đòi slot 2 còn `available` và có mặt sau hủy. |
| US-10 AC-10.1, AC-10.17; AC-11.1; RV02 | `bookAppointment`, HT-API-12 | Mở rộng | Slot `available` đang trả 201. Slot `booked` trả 409 «Khung giờ đã được đặt» | Cao | RV02 và WL-BR-28: lần đặt thường vào suất đang mời nhận đúng câu 409 đang có, không thêm mã mới. Điều kiện từ chối mới trên slot còn `available` làm đổi kết quả của HT-API-12. Nguyên tắc I giữ điều kiện và mã lỗi của endpoint này. AC-10.17 là nhánh lần đặt vẫn lọt: đóng đề xuất, không tạo thêm lịch, không mời tiếp. |
| US-10 AC-10.1; HT-BR-13 | `doctorRepository.searchDoctors`, HT-API-06, chỉ số «Khung giờ trống» ở `patient.js` | Dùng lại | `availableSlots` đếm slot `status = available` từ hôm nay | Vừa | Cách đếm trên API tìm bác sĩ giữ nguyên. Suất đang mời nếu vẫn `available` vẫn nằm trong số này. `loadDoctors` chạy lại sau mỗi lần hủy của bệnh nhân. |
| US-10 AC-10.1 | `patient.js` `loadSlots` | Dùng lại | Mỗi dòng HT-API-07 có nút «Giữ chỗ» | Cao | Màn khung giờ vẽ đúng danh sách API trả. API giữ nguyên thì suất đang mời vẫn hiện và vẫn bấm đặt được. |
| US-10; HT-BR-16 | `staff.js` `loadManageSlots`, `PUT /api/slots/:id` | Dùng lại | HT-API-09 và HT-API-11. Slot `available` có nút «Chặn giờ», ghi `booked` không cần lịch | Cao | Suất đang mời vẫn `available` nên màn lịch làm việc vẫn hiện «Chặn giờ». Sau hủy, `loadAll` của nhân viên tải lại màn này. PUT đang chạy lấy suất khỏi `available` trong lúc đề xuất còn hạn. Nguyên tắc I giữ nguyên PUT. Đường chặn giờ không có luật danh sách chờ. |
| US-10 AC-10.9 | `slotService.createSlot`, `updateSlot` khi mở lại; HT-API-10, HT-API-11 | Dùng lại | Slot mới luôn `available`. Mở lại bị 409 khi còn lịch đang hoạt động | Thấp | Thêm slot và mở slot đang chặn không chọn người chờ. Hợp đồng hai endpoint giữ nguyên. HT-GAP-10: sửa slot kiểm tra rồi ghi ở hai lệnh, ngoài giao dịch. Story không biến đường đó thành cửa kích hoạt. |
| US-10 AC-10.4, AC-10.5, AC-10.7; RV12 | Cột `slots.date`, `start_time`, `end_time`; `pool.js` | Dùng lại | `date` và `time` không kèm múi giờ; phiên PostgreSQL UTC | Cao | Mốc 30 phút và hạn 15 phút so bằng giờ hiện tại đã đổi sang UTC+7. Cột slot là giờ tường Việt Nam. Cộng thêm 7 giờ vào cột làm đổi người được mời. Không đổi kiểu cột, vì response giờ của HT-API-07 đang là `HH24:MI` và `YYYY-MM-DD`. |
| US-10 AC-10.3, AC-10.4, AC-10.12, AC-10.15, AC-10.16, AC-10.18 | `appointments`, `slots`, `doctors.specialization_id` | Dùng lại để đọc | Không có chỉ mục trên `patient_id`, `doctor_id`, `date` | Vừa | Chọn người đọc đích, mức, phút chờ, lịch đang hoạt động, chuyên khoa của bác sĩ trên slot. HT-GAP-15: các cột đó chưa có chỉ mục. Không có bảng chờ để đọc. |
| US-10 AC-10.1, AC-10.15 | Không có bảng đề xuất | Thêm mới | Một đề xuất chưa kết thúc cho một bệnh nhân; một đề xuất đầu cho một suất | Cao | Nguyên tắc V đòi chỉ mục duy nhất cho hai ràng buộc sống còn này. Tạo đề xuất và việc giữ suất khỏi đặt thường nằm trong một giao dịch có khóa dòng slot (RV13). |
| US-10 AC-10.10 | CHECK `appointments.type` | Dùng lại | Chỉ `in_person` và `online` | Thấp | Đường đặt đang chạy không lưu giá trị thứ ba: giá trị lạ thành `in_person` trước khi ghi. Nhánh hình thức không hợp lệ không có cửa ghi trên luồng đang chạy. |
| US-10 AC-10.11 | `slots` không cấm giờ ngược hay giờ chồng | Dùng lại dữ liệu slot; thêm phép so trên đường chọn | `start_time`, `end_time`, các slot cùng `doctor_id` | Vừa | HT-BR-14 và HT-GAP-05: thêm slot vẫn không kiểm giờ. Lúc đưa suất vào chọn người thì giờ ngược hoặc chồng giờ không tạo đề xuất. Không siết CHECK của bảng `slots`. |
| US-10 AC-10.13 | Khóa ngoại `appointments` → `slots`, `patients`; `slots` → `doctors` | Dùng lại | `NO ACTION` | Thấp | Lịch đang chạy không trỏ tới slot, bác sĩ hay bệnh nhân không có thật. Nhánh «không có thật» lúc chọn người không có đường phát sinh từ hủy một lịch đang hiệu lực. |
| US-11 AC-11.1, AC-11.2 | `GET /api/slots`, `staff.js` | Thêm mới | Response slot không có ghi chú | Cao | Nhân viên cần thấy một trong hai câu khi chuỗi đã xong. HT-API-09 không có trường ghi chú. Thêm trường làm đổi response. Nguyên tắc I cấm sửa endpoint này. |
| US-11 AC-11.1, AC-11.2 | `bookAppointment`, `listAvailable` | Dùng lại | Slot `available`, không còn đề xuất chưa kết thúc, thì đặt được và hiện trong giờ trống | Thấp | Khi chuỗi kết thúc vì không có người hoặc đã xét hết, HT-BR-05 và HT-BR-12 khớp Then. Không thêm trạng thái slot. |
| US-10 AC-10.7; RV08 | Chỗ nhân viên thấy ghi chú của US-11 | Thêm mới | Một câu khác hai câu của US-11 | Vừa | Dưới 30 phút thì không gửi đề xuất, suất để người đặt thường, danh sách giờ trống đang có vẫn lọc `available` từ hôm nay. RV08: nhân viên thấy suất không được mời vì còn dưới 30 phút. Câu này không dùng hai câu của AC-11.1 và AC-11.2, và chưa có trong Then của AC-10.7. |
| US-10; US-04; US-01 | `server.js` middleware lỗi | Dùng lại | 500 trả `error.message`, có thể là câu của PostgreSQL | Vừa | HT-GAP-06. Ràng buộc cấm nhân rộng sang lỗi của việc mới: lỗi mới bằng tiếng Việt, không lộ SQL. Sửa handler chung đụng thông báo 500 của endpoint đang chạy. Vi phạm chỉ mục duy nhất đi qua handler này khi service không bắt trước. |
| US-10; US-04 | `tests/api.test.js` | Dùng lại | 14 test, gồm hủy trả slot về giờ trống, đặt đồng thời một slot, chặn giờ, mở lại sau hủy | Cao | Nguyên tắc I: 14 test xanh là điều kiện xong việc. Ca hủy đọc HT-API-07. Ca đặt đồng thời và ca khóa dòng slot không biết đề xuất. |
| Mọi story Must ghi dữ liệu mới | `migrate.js`, `seed.js` | Mở rộng `migrate`; seed lịch mẫu giữ nguyên | `create table if not exists`. Seed `on conflict do update` lịch 1 và lịch 2 | Vừa | Bảng mới đi theo kiểu migration đang có, SQL tham số hóa, không ORM. `seed.js` đang ghi đè lịch mẫu mỗi lần khởi động (HT-GAP-01). Ràng buộc: nạp lại nhiều lần và không ghi đè dữ liệu người dùng, hoặc phiên trước, đã tạo. |
