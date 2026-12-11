Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Blueprint

> **Bước:** B4 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Xác nhận:** người dùng, 2026-12-09
> **Vai:** Người thiết kế. Chi tiết đúng phương án trong mục Người chọn của `decision.md`.
> **Phương án:** 2. `waitlistService` mới, cùng tiến trình Express. Không gọi `appointmentService`. Không mở phương án 1 hay phương án 3.
> **Nguồn:** `decision.md` (Đã chốt), `alternatives.md` mục phương án 2, `impact-analysis.md` (Đã chốt), hồ sơ yêu cầu đã chốt, `01-pham-vi-va-boi-canh.md`, `02-quy-tac-nghiep-vu.md`, `04-du-lieu.md`, `05-api.md`, `06-thanh-phan-va-luong.md`, `08-khoang-trong.md`, `10-nguyen-tac-va-rang-buoc.md`.

Phương án này giữ nguyên thân `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot`. HT-API-01 … HT-API-16 giữ nguyên request, response và mã lỗi. Hai service cùng ghi `appointments` và `slots` là điều mục Người chọn đã chấp nhận. Chỉ mục `one_active_appointment_per_slot` là lớp cuối cho hai lịch đang hoạt động.

## 1. Thành phần

### Dùng lại

| Thành phần | Trách nhiệm | Liền kề | Phục vụ |
| --- | --- | --- | --- |
| `demoAuth`, `authService.authenticateByHeader` | Mọi route mới đòi header `X-Demo-User-Id` và gắn `req.user`. | `waitlist.routes.js` | HT-BR-01, HT-BR-02, WL-BR-08 |
| `errors.httpError`, `utils/validate.js` | Route và service trả lỗi có mã HTTP; chuẩn hóa số. | `waitlistService` | HT-BR-02, WL-BR-06 |
| `pool.getClient` | Service mở giao dịch. | `waitlistService` | Nguyên tắc V, HT-BR-07 |
| `appointmentRepository.findDetailedById`, `findForUpdate`, `create` | Đọc lịch đã hủy; lúc chấp nhận khóa dòng lịch và ghi lịch `booked`. Lời gọi đi từ `waitlistService` xuống repository. | `waitlistService` | HT-BR-06, HT-BR-09, WL-BR-20, AC-10.1 |
| `slotRepository.findForUpdate`, `updateStatus` | Khóa dòng slot; lúc chấp nhận chuyển slot sang `booked`. | `waitlistService` | Nguyên tắc V, WL-BR-20, RV02 |
| `doctorRepository`, `patients`, `specializations`, `doctors` | Đọc đích, tên, chuyên khoa. Không sửa hồ sơ và không sửa bác sĩ. | `waitlistService` | WL-BR-04, WL-BR-12, WL-BR-18, WL-BR-39 |
| Chỉ mục `one_active_appointment_per_slot` | Chặn hai lịch đang hoạt động trên một slot. | Cả hai service ghi lịch | HT-BR-07, HT-BR-08, WL-BR-35 |
| `appointmentService.cancelAppointment` | Hủy lịch đang hoạt động và đưa slot về `available`. Thân hàm giữ nguyên. | HT-API-16 | HT-BR-09, WL-BR-01 |
| `appointmentService.bookAppointment`, `confirmAppointment` | Đặt thường và xác nhận giữ nguyên. Lịch chấp nhận tạo ở `booked` đi vào đường xác nhận đang có. | HT-API-12, HT-API-15 | HT-BR-05 … HT-BR-08, HT-BR-10 |
| `slotService.createSlot`, `updateSlot` | Thêm slot và sửa slot giữ nguyên. Không gọi `waitlistService`. | HT-API-10, HT-API-11 | WL-BR-01, AC-10.9, HT-BR-14 … HT-BR-16 |
| `public/js/api.js`, `escapeHtml`, sự kiện `medbook:reload` | Gọi HTTP kèm header; chống chèn HTML; tải lại danh sách cũ sau thao tác. | `patient.js`, `staff.js` | WL-BR-36 |

### Mở rộng

| Thành phần | Trách nhiệm | Liền kề | Phục vụ |
| --- | --- | --- | --- |
| `server.js` | Thêm một `app.use("/api", waitlistRoutes)` trước handler 404 của `/api`. Không sửa handler lỗi và không sửa ba router cũ. | `waitlist.routes.js` | Nguyên tắc I, nguyên tắc III |
| `db/migrate.js` | Thêm bảng và chỉ mục của mục 3 bằng `create … if not exists`. | `waitlistRepository` | Nguyên tắc IV, nguyên tắc V, RV13 |
| `patient.js` hàm `cancelAppointment` | Sau toast «Đã hủy lịch hẹn» và trước `medbook:reload`, gọi route kích hoạt với mã lịch vừa hủy. | HT-API-16, route kích hoạt | WL-BR-01, WL-BR-27, AC-10.1 |
| `staff.js` hàm `cancelAppointment` | Cùng vị trí lời gọi như `patient.js`. | HT-API-16, route kích hoạt | WL-BR-01, WL-BR-27, AC-10.2 |
| `patient.js` vùng xem | Bệnh nhân thấy dòng chờ, đề xuất, hạn và kết cục của mình. | `GET /api/my-waitlist`, `index.html` | US-03, WL-BR-08, WL-BR-18, WL-BR-36 |
| `staff.js` vùng xem | Nhân viên thấy mọi dòng chờ, mọi đề xuất và ghi chú suất. | `GET /api/waitlist`, `index.html` | US-09, US-11, WL-BR-14, WL-BR-26 |
| `main.js` `loadAfterLogin` | Gọi hàm tải vùng xem của đúng vai sau khi vào ứng dụng. Handler `medbook:reload` đang có giữ nguyên; hai view tự nghe sự kiện đó. | `patient.js`, `staff.js` | US-03, US-09 |
| `public/index.html` | Thêm chỗ đặt vùng xem bệnh nhân và vùng xem nhân viên. | Hai view | US-03, US-09, US-11 |

`seed.js` không được câu ghi nào vào bảng mới. Nạp lại không đụng dòng chờ, đề xuất hay tin do người dùng đã tạo.

### Thêm mới

| Thành phần | Trách nhiệm | Liền kề | Phục vụ | Vì sao không dùng lại được |
| --- | --- | --- | --- | --- |
| `services/waitlistService.js` | Một chủ cho dòng chờ, chọn người, đề xuất, hạn và tin; kiểm chủ nằm trong service này. | Repository, `pool` | US-01 … US-11, các mã WL-BR của các việc đó | Chưa có service nào giữ các việc này. Phương án đã chọn giữ nguyên thân `appointmentService` và `slotService`. Service không gọi service, nên luật chờ không đặt vào hai service đó. |
| `repositories/waitlistRepository.js` | SQL tham số hóa cho dòng chờ, đề xuất và tin. | PostgreSQL | Cùng các story trên | Sáu bảng hiện có không chứa ba nhóm này. Repository hiện có không có câu SQL tương ứng. |
| `routes/waitlist.routes.js` | Nhận HTTP, gọi đúng một hàm của `waitlistService` mỗi route. | `demoAuth`, `server.js` | Các hợp đồng trong `api.md` | `appointments.routes.js` đang gọi `appointmentService`. Route hủy phải giữ một lời gọi `cancelAppointment`. Hợp đồng mới không đặt vào file đó. |

Ba thành phần thêm mới đều có bước trong luồng mục 2 hoặc có hợp đồng mà bước đó gọi. Không có thành phần thêm mới nào thừa.

`waitlistService` còn các hàm ghi, gỡ, gán mức, xem, chấp nhận và từ chối. Các hàm đó phục vụ US-01 … US-09 và US-04, US-05. Chúng không phải bước của luồng US-10, trừ phép so hạn và phép chọn người khi từ chối hoặc quá hạn (AC-10.5, AC-10.6). Hợp đồng của chúng nằm ở `api.md`.

## 2. Tương tác

Người giao bước không ghi mã story. Story Must đứng đầu backlog là US-01. Luồng chi tiết của file này là **US-10**, không phải US-01.

Người chọn đã chỉ định cửa: lời gọi trong `patient.js` và `staff.js`, sau khi `POST /api/appointments/:id/cancel` trả thành công, sau câu báo đã hủy, và trước `medbook:reload`. Quyết định còn bắt blueprint để route đó gọi lại được trên lịch đã `cancelled`, và chốt một thứ tự khóa. US-01 không có bước hủy, không tạo đề xuất, và không khóa slot. Lấy US-01 thì không có chỗ đứng cho cửa đã chỉ định.

Luồng này đi hết việc US-10 mà phương án 2 đã nhận, gồm các đường khác và các ngoại lệ đã có tiêu chí. Vế «suất đang mời không hiện giờ trống và không đặt được» của AC-10.1, AC-10.17, và AC-11.3 trên HT-API-09 nằm ở mục «Việc phương án không làm».

### Luồng chính — AC-10.1

Given của AC-10.1: lịch `booked`, hình thức `in_person`, suất còn ít nhất 30 phút trước giờ bắt đầu theo giờ Việt Nam, hai dòng chờ đúng bác sĩ, một Khẩn và một Thường, không trùng giờ, không đang giữ đề xuất khác. Người thao tác đã đăng nhập.

| Bước | Ai | Hành động | Hợp đồng hoặc sự kiện | Dữ liệu vào / ra | Trạng thái đổi |
| --- | --- | --- | --- | --- | --- |
| 1 | Bệnh nhân hoặc nhân viên | Bấm Hủy trên lịch đang hoạt động. | Nút Hủy đang có trong `patient.js` hoặc `staff.js` | Mã lịch trên nút | Chưa đổi |
| 2 | View | Gọi hủy. | HT-API-16, không sửa | Vào: mã lịch, header. Ra: lịch `cancelled` trong `data` | Lịch sang `cancelled`. Slot sang `available`. Cùng giao dịch của `cancelAppointment` |
| 3 | View | Báo đã hủy. | Toast «Đã hủy lịch hẹn» đang có | Không gọi thêm | Không đổi |
| 4 | View | Gọi kích hoạt. Lời gọi đứng trước `medbook:reload`. | `POST /api/waitlist/activations` | Vào: `appointmentId` của lịch vừa hủy, header. Bệnh nhân nhận `data.ok`. Nhân viên nhận đề xuất hoặc ghi chú | Xem bước 6–8 |
| 5 | Route | Gọi một hàm của `waitlistService`. Không gọi `appointmentService`. | Route mới | `req.user`, `appointmentId` | Chưa đổi nếu hàm từ chối trước giao dịch |
| 6 | `waitlistService` | Đọc lịch để lấy `slotId`. Mở giao dịch. Khóa slot, rồi khóa dòng lịch. Chỉ tiếp tục khi lịch đang khóa là `cancelled` và chưa có chuỗi của mã lịch này. | Repository | Lịch, slot, dòng chờ đang `active` | Giữ khóa đến commit |
| 7 | `waitlistService` | Chạy phép chọn ở dưới. Với Given AC-10.1, người đứng đầu là dòng Khẩn. | Cùng giao dịch | Một đề xuất, hạn 15 phút kể từ lúc tạo, hình thức `in_person` của lịch vừa hủy | Một đề xuất `open`. Dòng chờ chưa gỡ. Slot vẫn `available` |
| 8 | `waitlistService` | Ghi một tin cho bệnh nhân được mời, đủ các mục WL-BR-18, và một tin cho nhân viên là đã mời ai. Commit. | Cùng giao dịch | Không số điện thoại, không mật khẩu | Hai tin `recorded` |
| 9 | View | Lỗi của bước 4 được toast riêng. Rồi phát tải lại, kể cả khi bước 4 lỗi. | `medbook:reload` | HT-API-06 và HT-API-13 với bệnh nhân; HT-API-14 và HT-API-09 với nhân viên. Hai view gọi GET chỗ xem mới | Không ghi thêm |
| 10 | Bệnh nhân được mời, nhân viên | Thấy tin trên vùng xem. Bệnh nhân khác không có tin mời. Bác sĩ không có tin. | `GET /api/my-waitlist` hoặc `GET /api/waitlist` | Đề xuất đang mở, thời điểm hết hạn, tên người được mời trên tin nhân viên | Nếu GET thấy đề xuất đã qua hạn thì áp AC-10.5 trong request đó |

Hủy gọi thẳng HT-API-16, không qua hai hàm view, không chạy bước 4. Không có đề xuất. Đó là đánh đổi đã chấp nhận.

### Phép chọn

Một hàm trong `waitlistService`. Mọi lối tạo đề xuất gọi hàm này trong giao dịch đã khóa slot theo thứ tự mục 3. Mỗi lần gọi tạo nhiều nhất một đề xuất.

Phép so giờ, RV12: `date` và `start_time`, `end_time` của slot là giờ tường Việt Nam. Lấy thời điểm hiện tại của phiên, đổi sang UTC+7, rồi trừ với giờ tường ghép từ cột slot. Không cộng 7 giờ vào cột slot. Còn ít nhất 30 phút nghĩa là phần thời gian từ hiện tại đến giờ bắt đầu lớn hơn hoặc bằng 30 phút. Hạn đề xuất là thời điểm tuyệt đối lúc tạo cộng 15 phút. Đúng thời điểm hết hạn vẫn còn trong hạn. Lớn hơn thời điểm đó là quá hạn.

Thứ tự người, WL-BR-13, sau khi đã loại người không khớp đích: Khẩn, rồi Ưu tiên, rồi Thường. Thiếu mức tính là Thường. Cùng mức thì số phút chờ nhiều hơn đứng trước. Phút là phần nguyên của khoảng từ `recorded_at` đến lúc so, làm tròn xuống. Chênh dưới một phút thì bằng nhau. Rồi `recorded_at` sớm hơn. Rồi `patient_id` nhỏ hơn.

| Việc trong phép chọn | Kết quả | Tiêu chí |
| --- | --- | --- |
| Khớp đích: dòng một bác sĩ chỉ với slot của bác sĩ đó; dòng một chuyên khoa với slot của bác sĩ thuộc chuyên khoa đó | Người không khớp không vào tập | AC-10.3, WL-BR-12 |
| Mức ngoài Khẩn, Ưu tiên, Thường | Bỏ qua dòng trong lần này. Dòng vẫn nằm để nhân viên sửa. Lần chọn không dừng | AC-10.12, WL-BR-10 |
| Thiếu mức | Coi là Thường và vẫn xét | AC-10.18, WL-BR-10 |
| Đang có đề xuất `open` ở suất khác | Bỏ qua, xét người kế. Đề xuất cũ giữ nguyên | AC-10.15, WL-BR-15 |
| Đang có lịch đang hoạt động trùng khoảng giờ với suất | Bỏ qua, xét người kế. Không dời lịch cũ | AC-10.14, WL-BR-33 |
| Đang có lịch đang hoạt động trên đúng slot này | Không tạo đề xuất mới. Không tạo lịch thứ hai. Lịch đang có giữ nguyên. Có sang người kế hay không: Cần xác nhận | AC-10.16, WL-BR-34 |
| Đã từ chối hoặc đã quá hạn với đúng slot này | Không vào tập | WL-BR-23, WL-BR-24, AC-10.6 |
| Tập còn người | Tạo đúng một đề xuất `open` cho người đứng đầu. Hạn 15 phút từ lúc tạo. Hình thức bằng `type` của lịch vừa hủy. Ghi hai tin | AC-10.1, WL-BR-18, WL-BR-27, WL-BR-36 |
| Không còn người khớp hoặc không còn người phù hợp, và chưa phải trường hợp đã xét hết | Không tạo đề xuất. Tin nhân viên: «không có người chờ phù hợp». Bệnh nhân trong danh sách không có tin | AC-11.1, WL-BR-14 |
| Mọi người khớp đích đã từ chối hoặc quá hạn với slot này, không còn chấp nhận đang hiệu lực | Không tạo đề xuất. Không tạo lịch. Tin nhân viên: «đã xét hết danh sách, không ai nhận» | AC-11.2, WL-BR-26 |

Chỗ xem nhân viên không trả hai câu của AC-11.1 và AC-11.2 cho suất đang có đề xuất `open`.

Hai khoảng giờ trùng khi mỗi khoảng bắt đầu trước lúc khoảng kia kết thúc. Trường hợp chạm đúng một đầu: Cần xác nhận. Cùng cách hiểu cho giờ chồng của AC-10.11.

### Đường khác của cùng luồng

| Tiêu chí | Chỗ khác luồng chính | Phần giữ nguyên |
| --- | --- | --- |
| AC-10.2 | Lịch nguồn là `confirmed`, hình thức `online`. Hủy lịch đã xác nhận vẫn đi bước 2 rồi bước 4. Hình thức ghi trên đề xuất là `online`. | Một đề xuất cho dòng Khẩn. Hạn 15 phút |
| AC-10.3 | Tập xét chỉ còn dòng chờ đúng bác sĩ của slot và dòng chờ đúng chuyên khoa của bác sĩ đó. | Thứ tự WL-BR-13 trên tập đó |
| AC-10.4 | Cùng mức: so phút làm tròn xuống, rồi thời điểm ghi nhận, rồi mã bệnh nhân. | Không có điểm số riêng |
| AC-10.18 | Dòng không có mức vẫn ở nhóm Thường. | Không dừng lần chọn |

### Nhánh ngoại lệ đã có tiêu chí

| Tiêu chí | Khi nào | Việc | Trạng thái | Không làm |
| --- | --- | --- | --- | --- |
| AC-10.8 | HT-API-16 trả 404, 409 hoặc 403 | `api()` ném lỗi. View không toast thành công, không gọi kích hoạt, không phát `medbook:reload` | Lịch không sang một trạng thái hủy mới | Không đề xuất |
| AC-10.9 | Thêm slot hoặc mở slot đang chặn | `createSlot` và `updateSlot` chạy như hiện tại. Không có lời gọi sang `waitlistService` | Slot mới là `available`. Mở chặn theo HT-BR-15 | Không đề xuất |
| AC-10.7, RV08 | Phép chọn sắp gửi, lần đầu hoặc lần sang người kế, mà suất đã qua giờ bắt đầu, ngày trong quá khứ, hoặc còn dưới 30 phút | Không tạo đề xuất của lượt đó. Dưới 30 phút: tin nhân viên «suất không được mời vì còn dưới 30 phút» | Slot vẫn `available` | Không dùng hai câu US-11. Câu khi ngày trong quá khứ hoặc đã qua giờ bắt đầu: Cần xác nhận |
| AC-10.10 | `type` của lịch vừa hủy không phải `in_person` và không phải `online` | Không tạo đề xuất, không tạo lịch. Tin nhân viên: hình thức không hợp lệ | Slot vẫn `available`. Danh sách chờ không đổi | Không sửa hình thức thành `in_person`. Bệnh nhân không có tin |
| AC-10.11 | Giờ kết thúc trước giờ bắt đầu, hoặc chồng giờ với slot khác của cùng bác sĩ | Không đưa vào chọn người | Danh sách chờ không đổi. Slot vẫn `available` | Tin nhân viên: suất không hợp lệ vì giờ ngược hoặc chồng giờ. Bệnh nhân không có tin |
| AC-10.13 | Slot, bác sĩ, chuyên khoa hoặc bệnh nhân không còn thật, hoặc slot không còn `available` để giữ cho đề xuất | Không chọn ai, không tạo đề xuất | Không lịch mới | Tin nhân viên nêu lý do đọc được từ các điều trên |
| AC-10.5 | Một request của service này đụng đề xuất đang `open` và thời điểm hiện tại đã qua hạn. Request đó là: kích hoạt ngay trước lúc định gửi, bệnh nhân mở chỗ của mình, bệnh nhân gửi phản hồi, nhân viên xem đề xuất, gỡ dòng đang giữ đề xuất | Trong cùng request: đề xuất thành `expired`, dòng chờ còn, người đó không được xét lại đúng slot, rồi gọi phép chọn cho người kế nếu lần gửi kế còn ít nhất 30 phút. Hạn mới tính từ lúc đề xuất mới được tạo | Đúng một tin bệnh nhân: đã kết thúc, kết cục quá hạn. Đúng một tin nhân viên: đã sang ai, nếu có người kế | Không có việc nền. Không có request thì chuỗi đứng |
| AC-10.6 | Từ chối trong hạn đã ghi nhận, còn người phù hợp chưa từ chối và chưa quá hạn với slot, lần gửi kế còn ít nhất 30 phút | Phép chọn chạy trong cùng request với từ chối | Người đã từ chối không có đề xuất mới cho slot này. Dòng chờ của họ vẫn `active` | Không tạo lịch |
| AC-10.17 | Người khác đặt được suất đang có đề xuất `open` bằng HT-API-12 | Không có bước. `bookAppointment` giữ nguyên và vẫn trả 201 khi slot còn `available` | Đề xuất không bị đóng bởi lần đặt đó | B4 không khép tiêu chí này bằng cách sửa thân `bookAppointment` |
| AC-11.3 | Nhân viên xem suất đang có đề xuất `open` | `GET /api/waitlist` không kèm hai câu US-11 cho suất đó | Đề xuất `open` vẫn là đề xuất đang mời | HT-API-09 không nhận ghi chú. Suất vẫn có trong HT-API-07 và HT-API-08 |

Đúng thời điểm hết hạn, phản hồi vẫn là trong hạn: chấp nhận đi theo hợp đồng phản hồi với kết quả AC-04.2, từ chối đi theo AC-05.2. Qua hạn mới vào AC-10.5.

### Việc phương án không làm

Các việc sau đã chấp nhận trong mục Người chọn. Blueprint không thêm bước để khép chúng.

- Sửa `listAvailable`, `listAvailableByDoctor`, HT-API-07, HT-API-08, HT-API-09, HT-API-12.
- Chuyển slot sang `booked` khi mới có đề xuất và chưa có lịch.
- Đóng đề xuất khi HT-API-12 đặt thành công, hoặc khi HT-API-11 chặn giờ trên slot `available`.
- Việc nền, `setInterval`, thư viện mới, SMS, email, tin cho bác sĩ.
- Hợp đồng cho US-12 … US-16. US-12 … US-16 nằm ngoài tập đã chấm.

## 3. Dữ liệu và trạng thái

### Thực thể dùng lại

| Thực thể | Cách dùng trong phương án này | Trạng thái |
| --- | --- | --- |
| `users`, `patients`, `doctors`, `specializations` | Đọc. Không thêm cột. Mức ưu tiên không ghi vào `patients`. | Giữ nguyên |
| `slots` | Khóa dòng khi tạo đề xuất và khi chấp nhận. Tạo đề xuất không đổi `status`. Chấp nhận gọi `updateStatus` sang `booked`. | Vẫn `available` hoặc `booked` |
| `appointments` | Đọc lịch hủy. Chấp nhận gọi `create` với `status` `booked` và `type` đúng giá trị trên đề xuất. | Vẫn `booked`, `confirmed`, `cancelled`. `cancelled` là trạng thái cuối của đường hủy đang có |

`appointmentRepository.findDetailedById` đang trả `patientPhone`. Service bỏ số điện thoại và mật khẩu trước khi ghi tin hoặc trả HTTP.

### Thực thể thêm mới

Ba bảng. Mỗi bảng có bước của luồng US-10 hoặc của hợp đồng mà luồng đó gọi khi từ chối, quá hạn, hoặc khi bệnh nhân và nhân viên xem.

`waitlist_entries` — một bệnh nhân, đúng một đích.

| Cột | Ý nghĩa |
| --- | --- |
| `id` | Khóa chính |
| `patient_id` | Bệnh nhân của dòng. Khóa ngoại tới `patients` |
| `doctor_id` | Đích bác sĩ. Rỗng khi đích là chuyên khoa |
| `specialization_id` | Đích chuyên khoa. Rỗng khi đích là bác sĩ |
| `priority` | `urgent`, `high`, `normal`, hoặc giá trị khác để AC-10.12 còn xét được. Không CHECK ba giá trị. Thiếu mức lưu `null` và lúc chọn coi là Thường |
| `recorded_at` | `timestamptz`, lúc ghi nhận. Mốc tính phút chờ |
| `status` | `active` hoặc `removed` |

Ràng buộc: đúng một trong hai cột đích có giá trị. Ánh xạ: `urgent` là Khẩn, `high` là Ưu tiên, `normal` là Thường.

`waitlist_offers` — một lời mời cho một suất.

| Cột | Ý nghĩa |
| --- | --- |
| `id` | Khóa chính |
| `source_appointment_id` | Lịch `cancelled` đã mở chuỗi. Các đề xuất của cùng chuỗi dùng chung mã này |
| `patient_id` | Người được mời |
| `entry_id` | Dòng chờ lúc mời. Còn trỏ sau khi dòng bị gỡ |
| `slot_id` | Suất bị khóa và suất được đặt khi chấp nhận |
| `doctor_id`, `specialization_id` | Nội dung WL-BR-18 tại lúc tạo |
| `date`, `start_time`, `end_time` | Giờ tường Việt Nam chụp lúc tạo |
| `type` | `in_person` hoặc `online`, lấy từ lịch vừa hủy |
| `expires_at` | Thời điểm tuyệt đối, lúc tạo cộng 15 phút |
| `status` | `open`, `accepted`, `declined`, `expired`, `closed` |
| `closed_reason` | Rỗng khi không phải `closed`. Giá trị service ghi: `not_valid`, `entry_removed`, `overlap`, `not_on_list`, `slot_not_for_offer`, `already_on_slot` |

`waitlist_messages` — tin trong MedBook, tách khỏi đề xuất.

| Cột | Ý nghĩa |
| --- | --- |
| `id` | Khóa chính |
| `audience` | `patient` hoặc `staff` |
| `patient_id` | Người nhận khi `audience` là `patient`. Rỗng với tin nhân viên |
| `offer_id` | Đề xuất liên quan. Rỗng với tin chỉ dành cho nhân viên khi không có đề xuất |
| `slot_id` | Suất |
| `source_appointment_id` | Cùng mã chuỗi với đề xuất |
| `kind` | `invited`, `accepted`, `declined`, `expired`, `no_candidate`, `exhausted`, `under_30`, `invalid_type`, `invalid_slot`, `invalid_target` |
| `status` | `recorded` hoặc `not_delivered`. Mặc định `recorded` |
| `created_at` | Lúc ghi |

Không có cột số điện thoại hay mật khẩu. Tên bệnh nhân, tên bác sĩ và tên chuyên khoa đọc bằng khóa ngoại lúc trả về.

Tin `no_candidate` là câu «không có người chờ phù hợp». Tin `exhausted` là câu «đã xét hết danh sách, không ai nhận». Tin `under_30` là câu «suất không được mời vì còn dưới 30 phút». Tin `invited` mang đủ mục WL-BR-18 cho bệnh nhân và câu đã mời ai cho nhân viên.

### Trạng thái và chuyển

Dòng chờ:

| Từ | Sang | Ai gây ra | Điều kiện đã có |
| --- | --- | --- | --- |
| — | `active`, mức `normal`, `recorded_at` là lúc ghi | Bệnh nhân tự ghi, hoặc nhân viên ghi giúp không gửi mức | US-01, US-06, RV10 |
| `active` | `active`, đổi `priority` | Nhân viên | US-08. Bệnh nhân gửi Khẩn hoặc Ưu tiên thì mức không đổi |
| `active` | `removed` | Bệnh nhân gỡ dòng của mình, hoặc nhân viên gỡ | US-02, US-07. Dòng đích khác không đổi |
| `active` | `removed` | Chấp nhận trong hạn | WL-BR-20. Chỉ dòng đúng đích của suất. Dòng đích khác vẫn `active` |

Đề xuất:

| Từ | Sang | Ai gây ra | Hệ quả đã có |
| --- | --- | --- | --- |
| — | `open` | Phép chọn | Một người, hạn 15 phút, slot vẫn `available` |
| `open` | `accepted` | Bệnh nhân của đề xuất chấp nhận khi còn trong hạn, kể cả đúng thời điểm hết hạn | Lịch mới `booked`, hình thức đúng đề xuất, slot `booked`, gỡ đúng dòng chờ. Không đi qua `bookAppointment` |
| `open` | `declined` | Bệnh nhân của đề xuất từ chối khi còn trong hạn, kể cả đúng thời điểm hết hạn | Dòng chờ còn. Không tạo lịch. Phép chọn người kế nếu slot còn `available` và còn ít nhất 30 phút |
| `open` | `expired` | Request đụng đề xuất và thời điểm hiện tại đã qua `expires_at` | Dòng chờ còn. Phép chọn người kế cùng điều kiện 30 phút |
| `open` | `closed` | Gỡ đúng dòng đang giữ đề xuất | RV05: không tính là từ chối, không tạo lịch. Slot còn `available` và còn ít nhất 30 phút thì phép chọn người kế. Slot không còn `available` thì không mời |
| `open` | `closed` | Chấp nhận lúc không còn trong danh sách, trùng giờ, suất không còn dành cho đề xuất, đích không còn thật, hoặc slot không còn trống | AC-04.4, AC-04.7, WL-BR-30, WL-BR-31, WL-BR-33. Không tạo lịch. Chỉ mời người kế khi tiêu chí của nhánh đó đã nói và lần gửi còn ít nhất 30 phút |
| `open` | `closed`, `closed_reason` `already_on_slot` | Chấp nhận khi người đó đã có lịch đang hoạt động trên đúng slot | AC-04.8. Không tạo lịch thứ hai. Lịch đang có giữ nguyên |

`declined` và `expired` không quay về `open`. Người đó không được đề xuất mới cho đúng slot. `closed` không nằm trong tập đó: không tính là từ chối.

Câu bệnh nhân thấy khi `closed` vì `entry_removed`, `overlap`, `not_on_list`, `slot_not_for_offer` hoặc `already_on_slot`: Cần xác nhận. Không hiện các kết cục đó là từ chối. `not_valid` hiện «không còn hiệu lực».

### Đồng thời và gọi lại

Mọi ghi của `waitlistService` nằm trong một giao dịch. Mọi giao dịch của service này có khóa dòng thì khóa theo đúng thứ tự sau, rồi mới ghi:

1. `slots`, bằng `slotRepository.findForUpdate`.
2. `appointments`, bằng `appointmentRepository.findForUpdate`, chỉ khi giao dịch còn khóa lịch.
3. Cập nhật đề xuất bằng câu `update … where id = $1 and status = 'open' returning id`.

Không khóa `appointments` trước `slots` trong `waitlistService`. Thứ tự này cùng hướng với F-1. F-2 của `cancelAppointment` vẫn khóa lịch rồi mới ghi slot. Phương án không sửa F-2. Một giao dịch F-2 đang giữ dòng lịch và chờ khóa slot, cùng lúc một giao dịch chấp nhận đang giữ slot và chờ khóa dòng lịch của cùng bệnh nhân, vẫn có thể chờ nhau. Chỉ mục không phá chờ khóa đó.

Tạo đề xuất khóa dòng slot rồi mới ghi đề xuất và tin. Không đổi `slots.status` trong giao dịch đó. Vế RV13 «không cho đặt thường» không chạy trên HT-API-12.

Chấp nhận, trong một giao dịch: khóa slot, khóa các lịch đang hoạt động của bệnh nhân để so trùng giờ, cập nhật có điều kiện đề xuất `open`, ghi lịch, chuyển slot sang `booked`, gỡ đúng dòng chờ, ghi tin, rồi commit. Vi phạm `one_active_appointment_per_slot` bị service bắt, rollback, trả «Suất đã có người nhận», không trả câu của PostgreSQL.

Hai lời chấp nhận khi slot chưa có lịch đang hoạt động: người được ghi nhận trước có lịch; người kia không có lịch. Nếu người kia còn đề xuất `open`, đề xuất đó thành `closed`. Không khoanh bằng số giây. Đường mời thường vẫn một đề xuất `open` trên một slot.

Hai lần ghi cùng bệnh nhân và cùng đích lúc cả hai còn chưa có dòng `active`: một lần thành, lần kia 409, còn một dòng, `recorded_at` của dòng đã có không đổi.

Chỉ mục:

| Tên | Khóa | Phần dòng |
| --- | --- | --- |
| `one_active_waitlist_entry_per_patient_doctor` | `(patient_id, doctor_id)` | `status = 'active'` và `doctor_id` không rỗng |
| `one_active_waitlist_entry_per_patient_specialization` | `(patient_id, specialization_id)` | `status = 'active'` và `specialization_id` không rỗng |
| `one_open_offer_per_patient` | `(patient_id)` | `status = 'open'` |
| `one_open_offer_per_slot` | `(slot_id)` | `status = 'open'` |

Service bắt vi phạm chỉ mục duy nhất và trả câu tiếng Việt của hợp đồng tương ứng. Lỗi khác thoát khỏi `waitlistService` cũng là `httpError` với câu tiếng Việt, không kèm tên bảng, tên ràng buộc, hay `error.message` của PostgreSQL. Middleware lỗi trong `server.js` không sửa.

Gọi lại `POST /api/waitlist/activations` cho một lịch đã `cancelled`: nếu đã có đề xuất hoặc tin mang `source_appointment_id` đó thì không tạo đề xuất đầu nữa, không ghi thêm tin, trả trạng thái chuỗi hiện có. Nếu chưa có dòng nào mang mã đó thì chạy phép chọn lại. Lịch không ở `cancelled` thì không ghi. Lỗi của route này không đổi mã và body mà HT-API-16 đã trả.

Gỡ một dòng đã `removed`, hoặc gán mức trên dòng đã `removed`: không ghi thêm, không gọi phép chọn.

`messages.status = not_delivered` không có request ghi trong phương án này. RV06 dựng ca kiểm bằng trạng thái bản ghi. Bệnh nhân chưa mở ứng dụng không làm đổi trạng thái đó. Cột mặc định `recorded`. Request nào ghi `not_delivered`: Cần xác nhận.

### Cần xác nhận

| # | Thiếu | Vì sao cần trước khi hiện thực | Ai nên trả lời |
| --- | --- | --- | --- |
| 1 | AC-10.16 không nói sau khi không tạo đề xuất cho người đã có lịch đang hoạt động trên đúng slot thì có xét người kế không. | Phép chọn thiếu một nhánh. Không tự thêm «xét người kế». | Tổ điều phối lịch khám |
| 2 | Hai khoảng chạm đúng một đầu có tính trùng giờ và có tính chồng slot hay không. | AC-10.11 và AC-10.14 cần một phép so. File này chưa chọn toán tử tại đúng một đầu. | Tổ điều phối lịch khám |
| 3 | Câu nhân viên thấy khi suất có ngày trong quá khứ hoặc đã qua giờ bắt đầu. | RV08 chỉ chốt câu cho «còn dưới 30 phút». WL-BR-02 vẫn cấm gửi. | Tổ điều phối lịch khám |
| 4 | Câu trên vùng xem khi đề xuất `closed` vì gỡ dòng hoặc vì điều kiện lúc chấp nhận, ngoài câu «không còn hiệu lực». | AC-03.3 đòi thấy kết cục. Nguồn cấm gọi các việc đó là từ chối và chưa cho câu thay thế. | Tổ điều phối lịch khám |
| 5 | Request nào ghi tin `not_delivered`. | Cột có vì RV06. Không có kênh ngoài để phát sinh thất bại, và US-16 không có hợp đồng. | Tổ điều phối lịch khám |
