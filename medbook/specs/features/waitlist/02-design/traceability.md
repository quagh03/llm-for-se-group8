Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Truy vết

> **Bước:** B6 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người review. Chỉ đối chiếu. Lượt này không sửa `blueprint.md` và không sửa `api.md`.
> **Người quyết:** người dùng, 2026-12-09. Sáu câu ở mục Người quyết.
> **Nguồn yêu cầu:** `prioritized-backlog.md` (Must là US-01 … US-11), `acceptance-criteria.md` (US-01 … US-16 đều có tiêu chí), `business-rules.md`
> **Nguồn thiết kế:** `blueprint.md`, `api.md`

Đối chiếu câu đang viết trong ba file yêu cầu với hai file thiết kế. Quyết định A5 chưa được chép vào tiêu chí hoặc vào luật thì không được tính là câu của tiêu chí. Chỗ thiết kế đi theo quyết định đó mà file yêu cầu chưa sửa, trạng thái là Một phần và ghi chú nêu mã review.

Chỗ đứng của story ngoài luồng US-10 là hợp đồng trong `api.md` và hàm của `waitlistService`. US-12 … US-16 có tiêu chí nên có dòng. Blueprint đã ghi các story đó ngoài tập đã chấm và không có hợp đồng.

Trạng thái:

- **Đủ:** thành phần hoặc hợp đồng được nêu, và kết quả của ID nằm ở đó.
- **Một phần:** có chỗ đứng, còn thiếu một vế, lệch câu đang viết, hoặc còn `Cần xác nhận`.
- **Chưa có:** không có thành phần hoặc hợp đồng làm việc đó. Dòng Chưa có ghi quyết định bỏ hoặc `Cần xác nhận`.

Tổng: story Must 9 Đủ, 2 Một phần, 0 Chưa có. Tiêu chí 49 Đủ, 17 Một phần, 17 Chưa có. Quy tắc 41 Đủ, 12 Một phần, 2 Chưa có.

---

## Story Must

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| US-01 | `POST /api/waitlist-entries`, `waitlistService`, `waitlist_entries` | Đủ | Bệnh nhân gửi một `doctorId` hoặc một `specializationId`. Dòng `active`, mức `normal`, `recordedAt` lúc ghi. |
| US-02 | `POST /api/waitlist-entries/:id/remove` | Đủ | Bệnh nhân gỡ dòng của mình thì dòng `removed`. Phép chọn chỉ lấy dòng `active`. |
| US-03 | `GET /api/my-waitlist`, `patient.js` vùng xem | Một phần | Có chỗ xem dòng, đề xuất, hạn và kết cục. Tên đích trên dòng chờ chưa có. Đường ghi `not_delivered` đã chốt ở câu 5 là không có request. Câu khi `closed` đã có ở câu 4, blueprint và api chưa chép. |
| US-04 | `POST /api/waitlist-offers/:id/respond` | Đủ | Chấp nhận trong hạn tạo lịch `booked`, hình thức đúng đề xuất, slot `booked`, gỡ đúng dòng chờ. |
| US-05 | `POST /api/waitlist-offers/:id/respond` | Đủ | Từ chối trong hạn để đề xuất `declined`, dòng chờ còn, phép chọn người kế khi lần gửi còn đủ 30 phút. |
| US-06 | `POST /api/waitlist-entries` | Đủ | Nhân viên gửi `patientId` và đúng một đích. Không gửi mức thì lưu `normal`. |
| US-07 | `POST /api/waitlist-entries/:id/remove` | Đủ | Nhân viên gỡ mọi dòng. Dòng `removed` ra khỏi lần chọn sau. |
| US-08 | `POST /api/waitlist-entries/:id/priority`, phép chọn | Đủ | Nhân viên ghi `urgent`, `high` hoặc `normal`. Phép chọn xét Khẩn, rồi Ưu tiên, rồi Thường. Bệnh nhân gọi thì 403. |
| US-09 | `GET /api/waitlist`, `staff.js` vùng xem | Đủ | Nhân viên thấy mọi dòng `active`, mọi đề xuất, và người đang được mời trên đề xuất `open`. |
| US-10 | `patient.js` và `staff.js` hàm `cancelAppointment`, `POST /api/waitlist/activations`, phép chọn | Một phần | Hủy qua hai hàm view thì gọi kích hoạt và mời một người. Vế suất đang mời không hiện giờ trống và không đặt được theo luồng thường không có bước. Hủy gọi thẳng HT-API-16 không chạy kích hoạt. |
| US-11 | `GET /api/waitlist`, tin `no_candidate` và `exhausted` | Đủ | Hai câu dành cho nhân viên khi không có người phù hợp và khi đã xét hết. Suất đang có đề xuất `open` không kèm hai câu đó. |

---

## Tiêu chí

### US-01

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-01.1 | `POST /api/waitlist-entries` | Đủ | Body bệnh nhân chỉ có `doctorId`. 201, dòng `active`, `priority` `normal`, `recordedAt` lúc ghi. |
| AC-01.2 | `POST /api/waitlist-entries` | Đủ | Body chỉ có `specializationId`. Cùng kết quả, đích là chuyên khoa. |
| AC-01.3 | `POST /api/waitlist-entries`, hai chỉ mục một dòng `active` | Đủ | 409 chỉ khi còn dòng `active` cùng đích. Dòng `removed` không chặn. `recordedAt` của dòng mới là lúc ghi mới. |
| AC-01.4 | `POST /api/waitlist-entries` | Đủ | 400 khi thiếu đích hoặc ghi cả hai đích. 404 khi bác sĩ hoặc chuyên khoa không có. Không tạo dòng. |
| AC-01.5 | `POST /api/waitlist-entries` | Đủ | 409 «Đã có dòng chờ cho đích này». Dòng cũ giữ `recordedAt`, kể cả hai request cùng lúc. |
| AC-01.6 | `POST /api/waitlist-entries` | Đủ | Bệnh nhân gửi `patientId` của người khác thì 403 «Không đủ quyền». Không tạo dòng. |

### US-02

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-02.1 | `POST /api/waitlist-entries/:id/remove` | Đủ | Dòng thành `removed`. Phép chọn đọc dòng `active`. Hợp đồng còn đóng đề xuất `open` bằng `entry_removed` và có thể mời người kế; Then đang viết chưa có vế đó, và vế đã viết vẫn đúng. |
| AC-02.2 | `POST /api/waitlist-entries/:id/remove` | Đủ | Hợp đồng giữ dòng đích khác, nên `recordedAt` của dòng đó không bị ghi lại. |
| AC-02.3 | `POST /api/waitlist-entries/:id/remove` | Đủ | Bệnh nhân gỡ dòng người khác thì 403. Dòng và đề xuất không đổi. |

### US-03

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-03.1 | `GET /api/my-waitlist`, `patient.js` vùng xem | Một phần | Đề xuất có tên bệnh nhân, tên bác sĩ, chuyên khoa, ngày, giờ, hình thức và `expiresAt`. Dòng chờ trả `doctorId` hoặc `specializationId`, chưa có tên đích. Hợp đồng không trả dòng hay đề xuất của người khác. |
| AC-03.2 | `GET /api/my-waitlist` | Một phần | Khi tin đã là `not_delivered`, hạn trên đề xuất là hạn đã ghi và bệnh nhân không nhận thêm tin lỗi. Câu 5 đã chốt theo SR14: không có request ghi `not_delivered`, ca kiểm cài sẵn trạng thái trên bản ghi. Blueprint chưa xóa câu Cần xác nhận. |
| AC-03.3 | `GET /api/my-waitlist` | Một phần | `accepted`, `declined` và `expired` có trong `offers`. `not_valid` hiện «không còn hiệu lực». Câu 4 đã chốt năm câu còn lại; blueprint và api chưa chép. Kết cục thu hồi không có trạng thái riêng. |
| AC-03.4 | `demoAuth` trên `GET /api/my-waitlist` | Đủ | Thiếu header, header không phải số, hoặc không có người dùng thì 401 với ba câu đang có. |
| AC-03.5 | `GET /api/my-waitlist` | Đủ | Không có tham số chọn bệnh nhân khác. `entries`, `offers` và `messages` chỉ của người đang đăng nhập. |

### US-04

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-04.1 | `POST /api/waitlist-offers/:id/respond` | Đủ | `choice` «chấp nhận» trong hạn: đề xuất `accepted`, lịch mới `booked`, hình thức đúng đề xuất, slot `booked`, đúng dòng chờ `removed`, dòng đích khác còn. Một tin bệnh nhân và một tin nhân viên. Không có tin cho bác sĩ. |
| AC-04.2 | `POST /api/waitlist-offers/:id/respond` | Đủ | Đúng `expiresAt` vẫn là chấp nhận trong hạn. `type` `online` ghi nguyên lên lịch. |
| AC-04.3 | `POST /api/waitlist-offers/:id/respond` | Đủ | Chấp nhận khi đề xuất đã `expired` thì 409 «Đã hết hạn». Đề xuất giữ `expired`. Đề xuất `open` của người sau giữ nguyên. Không tạo lịch. |
| AC-04.4 | `POST /api/waitlist-offers/:id/respond` | Một phần | Chấp nhận lúc rời danh sách, trùng giờ, hoặc suất không còn dành cho đề xuất: 409 «Không nhận chấp nhận», đề xuất `closed`, không tạo lịch. Mời người kế chỉ khi slot còn `available` và còn ít nhất 30 phút. Then đang viết mời khi suất còn trống, chưa có mốc 30 phút. RV08 đã chốt mốc đó; AC-04.4 chưa được viết lại. |
| AC-04.5 | `POST /api/waitlist-offers/:id/respond`, chỉ mục `one_active_appointment_per_slot` | Một phần | Hợp đồng có 409 «Suất đã có người nhận» và đóng đề xuất `open` của người ghi nhận sau. Câu 6 chốt cửa theo SR01: hai request trên cùng một đề xuất, hoặc một lời chấp nhận và một lần đặt thường. Given hai đề xuất đã mở sẵn vẫn không dựng được. AC-04.5 chưa được viết lại. |
| AC-04.6 | `POST /api/waitlist-offers/:id/respond` | Đủ | Thiếu `choice` hoặc khác «chấp nhận» và «từ chối» thì 400 «Phản hồi không hợp lệ». Đề xuất vẫn `open`. Không tạo lịch. |
| AC-04.7 | `POST /api/waitlist-offers/:id/respond` | Đủ | 409 «Không còn hiệu lực», `closedReason` `not_valid`. Không tạo lịch. Không mời thêm khi slot không còn trống. |
| AC-04.8 | `POST /api/waitlist-offers/:id/respond` | Đủ | 409 «Không nhận chấp nhận», `closedReason` `already_on_slot`. Không tạo lịch thứ hai. Lịch đang có trên slot giữ nguyên. Không mời người kế. |
| AC-04.9 | `demoAuth`, `POST /api/waitlist-offers/:id/respond` | Đủ | Người chưa đăng nhập dừng ở 401. Người không phải bệnh nhân của đề xuất thì 403. Đề xuất không đổi. Không tạo lịch. |

### US-05

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-05.1 | `POST /api/waitlist-offers/:id/respond`, phép chọn | Một phần | Từ chối trong hạn: đề xuất `declined`, dòng chờ `active`, không tạo lịch, một tin bệnh nhân là đã từ chối. Tin nhân viên «đã sang ai» khi phép chọn tạo được người kế. Phép chọn chỉ mời khi còn ít nhất 30 phút. Then đang viết luôn mời người kế. RV08 đã chốt mốc 30 phút; AC-05.1 chưa được viết lại. |
| AC-05.2 | `POST /api/waitlist-offers/:id/respond` | Một phần | Đúng `expiresAt` vẫn là từ chối trong hạn, đề xuất `declined`. Cùng điều kiện 30 phút với AC-05.1 khi mời người kế. |
| AC-05.3 | `POST /api/waitlist-offers/:id/respond` | Đủ | Từ chối khi đề xuất không còn `open` thì 409 «Đề xuất đã kết thúc». Đề xuất, suất và người đang được xét không đổi. |
| AC-05.4 | `POST /api/waitlist-offers/:id/respond` | Một phần | Từ chối trong các điều kiện này vẫn 200, đề xuất `declined`, không tạo lịch, lịch đang có không đổi. Mời người kế chỉ khi slot còn `available` và còn ít nhất 30 phút. Then đang viết mời khi suất còn trống. RV08 đã chốt; AC-05.4 chưa được viết lại. |

### US-06

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-06.1 | `POST /api/waitlist-entries` | Đủ | Nhân viên, `patientId` và `doctorId`: 201, dòng của đúng bệnh nhân, đích là bác sĩ. Không gửi mức thì `normal`, `recordedAt` lúc ghi. Then đang viết chưa nói mức và mốc; hai việc đó vẫn có trên hợp đồng. |
| AC-06.2 | `POST /api/waitlist-entries` | Đủ | Nhân viên gửi `specializationId` và không gửi bác sĩ. Đích là chuyên khoa. |
| AC-06.3 | `POST /api/waitlist-entries` | Đủ | 400 «Thiếu bệnh nhân», «Thiếu đích», «Không ghi cả bác sĩ và chuyên khoa». 404 khi bệnh nhân, bác sĩ hoặc chuyên khoa không có. Không tạo dòng. |
| AC-06.4 | `POST /api/waitlist-entries` | Đủ | 409 «Đã có dòng chờ cho đích này». `recordedAt` của dòng cũ giữ nguyên. |
| AC-06.5 | `demoAuth`, `POST /api/waitlist-entries` | Đủ | Người chưa đăng nhập thì 401. Người không phải bệnh nhân của dòng và không phải nhân viên thì 403. Không tạo dòng. |

### US-07

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-07.1 | `POST /api/waitlist-entries/:id/remove` | Đủ | Nhân viên gỡ được mọi dòng. Dòng `removed` không còn trong tập `active`. Cùng nhánh đóng đề xuất `open` như AC-02.1; Then đang viết chưa có nhánh đó. |
| AC-07.2 | `POST /api/waitlist-entries/:id/remove` | Đủ | Gỡ một dòng trong hai dòng của cùng bệnh nhân. Dòng kia không đổi. |
| AC-07.3 | `POST /api/waitlist-entries/:id/remove` | Đủ | Người không phải nhân viên gỡ dòng của người khác thì 403. Dòng không đổi. |

### US-08

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-08.1 | `POST /api/waitlist-entries/:id/priority`, phép chọn, `POST /api/waitlist/activations` | Đủ | Nhân viên gửi `urgent`. Sau hủy đủ 30 phút, phép chọn để Khẩn đứng trước Ưu tiên và Thường. |
| AC-08.2 | `POST /api/waitlist-entries/:id/priority`, phép chọn | Đủ | Đổi xuống `normal` thì lần chọn sau không còn coi dòng đó là Khẩn. Khi không còn Khẩn, thứ tự đưa dòng Ưu tiên còn lại lên trước. Then đang viết chưa gọi tên dòng đó; phép chọn theo WL-BR-13 cho ra kết quả RV09. |
| AC-08.3 | `POST /api/waitlist-entries/:id/priority`, `POST /api/waitlist-entries` | Đủ | Bệnh nhân gọi route mức thì 403. Body tự đăng ký không đọc mức. Dòng tự ghi giữ `normal` khi nhân viên chưa gán mức khác. |

### US-09

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-09.1 | `GET /api/waitlist`, `staff.js` vùng xem | Đủ | `entries` là mọi dòng `active`. `offers` là mọi đề xuất. Đề xuất `open` cho biết suất đang mời ai. |
| AC-09.2 | `GET /api/waitlist`, `waitlist_messages` | Một phần | `accepted`, `declined` và `expired` có `status` và kind tin `accepted`, `declined`, `expired`. Kind tin cho «đã dừng» khi thu hồi không có trong danh sách kind. |
| AC-09.3 | `demoAuth` trên `GET /api/waitlist` | Đủ | Chưa đăng nhập thì 401, ba câu đang có. |
| AC-09.4 | `GET /api/waitlist` | Đủ | Bệnh nhân gọi thì 403 «Không đủ quyền». |

### US-10

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-10.1 | `patient.js` `cancelAppointment`, `POST /api/waitlist/activations`, phép chọn | Một phần | Luồng chính tạo một đề xuất `open` cho dòng Khẩn, hạn 15 phút, hình thức `in_person`, hai tin, dòng chờ chưa gỡ, slot vẫn `available`. Vế suất không hiện giờ trống và không đặt được theo luồng thường nằm ở mục Việc phương án không làm. HT-API-07, HT-API-08 và HT-API-12 giữ nguyên. |
| AC-10.2 | `staff.js` `cancelAppointment`, `POST /api/waitlist/activations` | Đủ | Lịch `confirmed`, hình thức `online`, vẫn đi hủy rồi kích hoạt. Đề xuất ghi `online`. |
| AC-10.3 | Phép chọn | Đủ | Dòng một bác sĩ chỉ khớp slot của bác sĩ đó. Dòng một chuyên khoa khớp slot của bác sĩ trong khoa đó. Thứ tự trên tập này là WL-BR-13. |
| AC-10.4 | Phép chọn | Đủ | Cùng mức thì so phút làm tròn xuống, rồi `recorded_at` sớm hơn, rồi `patient_id` nhỏ hơn. Chênh dưới một phút thì bằng nhau. |
| AC-10.5 | Phép so hạn trong `waitlistService` | Đủ | So hạn chạy trong kích hoạt, `GET /api/my-waitlist`, `GET /api/waitlist`, phản hồi, và gỡ dòng đang giữ đề xuất. Qua `expiresAt` thì đề xuất `expired`, dòng chờ còn, rồi phép chọn người kế nếu còn ít nhất 30 phút. Không có việc nền. |
| AC-10.6 | `POST /api/waitlist-offers/:id/respond`, phép chọn | Đủ | Từ chối trong hạn ghi nhận xong thì phép chọn chạy trong cùng request. Người đã từ chối không nhận đề xuất mới cho đúng slot. Dòng chờ của họ vẫn `active`. |
| AC-10.7 | Phép chọn | Một phần | Ngày trong quá khứ, đã qua giờ bắt đầu, hoặc dưới 30 phút thì không tạo đề xuất của lượt đó. Slot vẫn `available`. Dưới 30 phút có tin `under_30`. Câu 3 chốt thêm kind `past_start` cho ngày trong quá khứ và đã qua giờ bắt đầu. Blueprint chưa có kind đó. |
| AC-10.8 | HT-API-16, hai hàm `cancelAppointment` | Đủ | 404, 409 hoặc 403 thì view không gọi kích hoạt. Lịch không sang một trạng thái hủy mới. Không có đề xuất. |
| AC-10.9 | `slotService.createSlot`, `slotService.updateSlot` | Đủ | Hai hàm không gọi `waitlistService`. Thêm slot và mở chặn không tạo đề xuất. |
| AC-10.10 | Phép chọn, tin `invalid_type` | Đủ | `type` ngoài `in_person` và `online` thì không tạo đề xuất và không tạo lịch. Tin nhân viên là hình thức không hợp lệ. Hình thức không bị đổi thành `in_person`. Bệnh nhân không có tin. |
| AC-10.11 | Phép chọn, tin `invalid_slot` | Một phần | Giờ kết thúc trước giờ bắt đầu, hoặc chồng giờ với slot khác của cùng bác sĩ, thì không chọn người. Tin nhân viên nêu giờ ngược hoặc chồng giờ. Danh sách chờ không đổi. Câu 2 đã chốt: chạm đúng một đầu không tính chồng. Blueprint chưa chép phép so. |
| AC-10.12 | Phép chọn, cột `priority` | Đủ | Giá trị ngoài ba mức bị bỏ qua trong lần chọn. Dòng vẫn nằm để nhân viên sửa. Lần chọn không dừng. Cột không có CHECK ba giá trị, nên Given dựng được trên dữ liệu. Route ghi mức chỉ nhận ba mã. |
| AC-10.13 | Phép chọn, tin `invalid_target` | Đủ | Slot, bác sĩ, chuyên khoa hoặc bệnh nhân không còn thật, hoặc slot không còn `available`, thì không chọn ai và không tạo đề xuất. Tin nhân viên nêu lý do. |
| AC-10.14 | Phép chọn | Một phần | Người đang có lịch trùng khoảng giờ bị bỏ qua, người kế được xét, lịch cũ không bị dời. `bookAppointment` không thêm luật cấm trùng giờ. Câu 2 đã chốt: chạm đúng một đầu không tính trùng giờ. Blueprint chưa chép phép so. |
| AC-10.15 | Phép chọn, chỉ mục `one_open_offer_per_patient` | Đủ | Người đang có đề xuất `open` ở suất khác bị bỏ qua. Đề xuất cũ giữ đến khi trả lời hoặc hết hạn. Chỉ mục chặn hai đề xuất `open` của cùng một bệnh nhân. |
| AC-10.16 | Phép chọn | Đủ | Người đã có lịch đang hoạt động trên đúng slot thì không tạo đề xuất mới và không tạo lịch thứ hai. Lịch đang có giữ nguyên. Câu 1 chốt không xét người kế. Then của tiêu chí không có nhánh đó, và lời chốt cũng không thêm. |
| AC-10.17 | Không có | Chưa có | Quyết định không làm. `bookAppointment` giữ nguyên và vẫn trả 201 khi slot `available`. Đề xuất `open` không bị đóng bởi lần đặt đó. Blueprint ghi B4 không khép tiêu chí này bằng cách sửa thân `bookAppointment`. |
| AC-10.18 | Phép chọn | Đủ | `priority` null được coi là Thường và vẫn nhận đề xuất. Lần chọn không dừng vì thiếu mức. |

### US-11

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-11.1 | Phép chọn, tin `no_candidate`, `GET /api/waitlist` | Đủ | Không còn người khớp thì không tạo đề xuất. Tin nhân viên là «không có người chờ phù hợp». Response kích hoạt của bệnh nhân chỉ có `ok`. Slot `available`, HT-API-12 vẫn đặt được. |
| AC-11.2 | Phép chọn, tin `exhausted` | Đủ | Mọi người khớp đã từ chối hoặc quá hạn thì không tạo đề xuất và không tạo lịch. Tin nhân viên là «đã xét hết danh sách, không ai nhận». Những người đó không vào tập của đúng slot này. |
| AC-11.3 | `GET /api/waitlist` | Một phần | Suất còn đề xuất `open` thì `messages` không kèm `no_candidate` và không kèm `exhausted`. Vế suất không hiện giờ trống và không đặt được theo luồng thường không có trên HT-API-07, HT-API-08, HT-API-09, HT-API-12. |

### US-12

Quyết định bỏ cả story: ngoài tập đã chấm, không có hợp đồng trả lời thay. Nhân viên gọi `POST /api/waitlist-offers/:id/respond` thì 403.

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-12.1 | Không có | Chưa có | Quyết định bỏ. Không có route chấp nhận thay, và không có chỗ ghi người trả lời là nhân viên. |
| AC-12.2 | Không có | Chưa có | Quyết định bỏ. Không có route từ chối thay. |
| AC-12.3 | Không có | Chưa có | Quyết định bỏ. Chấp nhận sau hạn của chính bệnh nhân nằm ở AC-04.3. Lần nhân viên chấp nhận thay không có hợp đồng. |
| AC-12.4 | `POST /api/waitlist-offers/:id/respond` | Một phần | Bệnh nhân gửi lựa chọn lạ thì 400 «Phản hồi không hợp lệ», đề xuất vẫn `open`. Nhân viên gửi cùng body thì 403, vì không có hợp đồng trả lời thay. |
| AC-12.5 | Không có | Chưa có | Quyết định bỏ. Nhánh cùng kiểu cho chính bệnh nhân nằm ở AC-04.4. |
| AC-12.6 | Không có | Chưa có | Quyết định bỏ. Từ chối đề xuất đã kết thúc của chính bệnh nhân nằm ở AC-05.3. |
| AC-12.7 | `POST /api/waitlist-offers/:id/respond` | Đủ | Người không phải bệnh nhân của đề xuất thì 403 «Không đủ quyền». Đề xuất không đổi. |

### US-13

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-13.1 | Không có | Chưa có | Quyết định bỏ. US-13 ngoài tập đã chấm. Không có hợp đồng chỉ một người để mời trước. |
| AC-13.2 | Không có | Chưa có | Quyết định bỏ. Không có hợp đồng chỉ người đang chờ chuyên khoa. |
| AC-13.3 | Không có | Chưa có | Quyết định bỏ. Không có hợp đồng báo lý do người được chỉ không hợp lệ. |
| AC-13.4 | Không có | Chưa có | Quyết định bỏ. Thêm slot và mở chặn không gọi `waitlistService`, và cũng không có route chỉ người trên slot đó. |

### US-14

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-14.1 | Không có | Chưa có | Quyết định bỏ. US-14 ngoài tập đã chấm. Không có hợp đồng bỏ qua người đang tới lượt. |
| AC-14.2 | Không có | Chưa có | Quyết định bỏ. Không có sự kiện bỏ qua để lần hủy sau còn xét người đó ở suất khác. |
| AC-14.3 | Không có | Chưa có | Quyết định bỏ. Không có route bỏ qua trên slot mới hoặc slot vừa mở chặn. |

### US-15

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-15.1 | Không có | Chưa có | Quyết định bỏ. US-15 ngoài tập đã chấm. Không có hợp đồng dừng chuỗi và thu hồi đề xuất. `closedReason` không có mã thu hồi. |
| AC-15.2 | Không có | Chưa có | Quyết định bỏ. Given «chuỗi vừa bị dừng» không có bước tạo ra. |
| AC-15.3 | Không có | Chưa có | Quyết định bỏ. Không có route dừng chuỗi khi tin đang `not_delivered`. |

### US-16

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AC-16.1 | `GET /api/waitlist`, `GET /api/my-waitlist` | Một phần | `patientMessageStatus` để nhân viên thấy `not_delivered`. Bệnh nhân không nhận tin lỗi, `expiresAt` không tính lại, và vẫn gọi được route phản hồi khi đề xuất còn `open`. Câu 5, theo SR14: không có request ghi. US-16 vẫn ngoài hợp đồng đã chấm. |
| AC-16.2 | Không có | Chưa có | Quyết định bỏ. US-16 ngoài tập đã chấm. Không có hợp đồng gửi lại. |
| AC-16.3 | Phép so hạn | Một phần | Phép so hạn không đọc trạng thái tin. Qua hạn thì đề xuất `expired` và mời người kế theo AC-10.5. Given «tin không tới» dựng bằng bản ghi đã cài, cùng câu 5. |

---

## Quy tắc

### Phần 1 — luật đang thực thi

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| HT-BR-01 | `demoAuth` | Đủ | Route mới đi qua header `X-Demo-User-Id`. Không thêm cửa đăng nhập. |
| HT-BR-02 | `demoAuth` | Đủ | Mọi route mới đòi header. 401 dùng đúng ba câu đang có. |
| HT-BR-03 | `appointmentService`, `slotService` | Đủ | Thân các hàm đang phục vụ việc cũ giữ nguyên. Ma trận quyền của các việc đó không bị sửa. |
| HT-BR-04 | HT-API tài khoản, không nằm trong hợp đồng mới | Đủ | `api.md` không sửa API tài khoản. Hợp đồng mới không trả mật khẩu. |
| HT-BR-05 | `appointmentService.bookAppointment`, HT-API-12 | Một phần | Điều kiện và mã lỗi của đường đặt đang có giữ nguyên. Cột phải giữ còn vế suất đang mời không đặt được. Vế đó không có trên HT-API-12. |
| HT-BR-06 | `appointmentService.bookAppointment`, `appointmentRepository.create` | Đủ | Đường đặt thường giữ nguyên. Chấp nhận đề xuất tạo lịch `booked` với `type` lấy từ đề xuất, không đi qua `bookAppointment`. |
| HT-BR-07 | Chỉ mục `one_active_appointment_per_slot`, `slotRepository.findForUpdate` | Đủ | Chấp nhận khóa slot rồi ghi lịch. Vi phạm chỉ mục thì rollback. Tạo đề xuất không chuyển slot sang `booked`. |
| HT-BR-08 | HT-API-12, `POST /api/waitlist-offers/:id/respond` | Một phần | Hai lần đặt thường cùng slot giữ nguyên vì `bookAppointment` không sửa. Hai lời chấp nhận có câu 409 «Suất đã có người nhận». Cửa của người thứ hai là câu 6, cùng chỗ với AC-04.5. Hai đề xuất đã mở sẵn vẫn không dựng được. |
| HT-BR-09 | HT-API-16, `patient.js` và `staff.js` | Một phần | Điều kiện 404, 403, 409 và việc slot về `available` giữ nguyên trên HT-API-16. Kích hoạt danh sách chờ chỉ chạy khi hủy đi qua hai hàm view rồi gọi `POST /api/waitlist/activations`. |
| HT-BR-10 | `appointmentService.confirmAppointment` | Đủ | Đường xác nhận giữ nguyên. Xác nhận không gọi `waitlistService` và không tạo tin cho bác sĩ. |
| HT-BR-11 | HT-API-13, HT-API-14 | Đủ | Hai API lịch giữ nguyên, kể cả số điện thoại trên danh sách của nhân viên. API danh sách chờ không dùng khối trả về đó. |
| HT-BR-12 | HT-API-07, HT-API-08 | Một phần | Bộ lọc slot còn trống, ngày từ hôm nay, giữ nguyên. Cột phải giữ nói slot đang có đề xuất chưa kết thúc không nằm trong danh sách đó. Blueprint để suất đó vẫn có trong hai API này. |
| HT-BR-13 | HT-API-06 | Đủ | Luồng US-10 chỉ gọi lại API tìm bác sĩ khi `medbook:reload`. Query và cách đếm `availableSlots` không sửa. |
| HT-BR-14 | `slotService.createSlot`, HT-API-10 | Đủ | Thêm slot giữ nguyên và không gọi `waitlistService`. |
| HT-BR-15 | `slotService.updateSlot`, HT-API-11 | Đủ | Sửa slot giữ nguyên điều kiện, gồm việc không mở lại slot đang có lịch hoạt động. |
| HT-BR-16 | `slotService.updateSlot` | Đủ | Mở lại slot đang chặn không gọi `waitlistService`. |

### Phần 2 — luật danh sách chờ

| ID | Thành phần hoặc hợp đồng | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| WL-BR-01 | `POST /api/waitlist/activations`, `createSlot`, `updateSlot` | Một phần | Kích hoạt chạy sau hủy thành công trong `patient.js` và `staff.js`, cho cả lịch `booked` và `confirmed`. Thêm slot và mở chặn không kích hoạt. Hủy gọi thẳng HT-API-16 không chọn người. |
| WL-BR-02 | Phép chọn | Đủ | So giờ tường Việt Nam với giờ hiện tại đã đổi sang UTC+7. Dưới 30 phút, đã qua giờ bắt đầu, hoặc ngày trong quá khứ thì không gửi. Slot vẫn `available`. |
| WL-BR-03 | Phép chọn, tin `invalid_slot` | Một phần | Giờ ngược hoặc chồng giờ thì không chọn, không gửi, danh sách chờ không đổi, bệnh nhân không có tin. Câu 2 đã chốt chạm một đầu không tính chồng. Blueprint chưa chép phép so. |
| WL-BR-04 | `waitlist_entries`, `POST /api/waitlist-entries` | Đủ | Một dòng là một bệnh nhân và đúng một đích. Bệnh nhân tự ghi hoặc nhân viên ghi giúp. |
| WL-BR-05 | `POST /api/waitlist-entries/:id/remove` | Đủ | Bệnh nhân gỡ dòng của mình. Nhân viên gỡ mọi dòng. Người còn lại nhận 403 và dòng không đổi. |
| WL-BR-06 | `POST /api/waitlist-entries` | Đủ | Thiếu đích, cả hai đích, hoặc đích không có thật thì không tạo dòng và có câu riêng. Bệnh nhân tự ghi để trống mức thì lưu `normal`. |
| WL-BR-07 | `POST /api/waitlist-entries`, hai chỉ mục một dòng `active` | Đủ | Nhiều đích khác nhau thì mỗi đích một dòng. Cùng đích còn `active` thì 409, `recordedAt` cũ giữ nguyên, kể cả hai request cùng lúc. |
| WL-BR-08 | `GET /api/waitlist`, `GET /api/my-waitlist`, `demoAuth` | Đủ | Nhân viên thấy mọi dòng `active` và mọi đề xuất. Bệnh nhân chỉ thấy phần của mình. Chưa đăng nhập thì 401. |
| WL-BR-09 | `POST /api/waitlist-entries/:id/priority`, bảng `patients` | Đủ | Ba mức nằm trên dòng chờ. `patients` không thêm cột. Nhân viên gán và đổi mức. Bệnh nhân không ghi được Khẩn hay Ưu tiên. Tự đăng ký lưu `normal`. |
| WL-BR-10 | Phép chọn | Đủ | Thiếu mức coi là Thường. Giá trị ngoài ba mức bị bỏ qua, dòng vẫn còn, lần chọn không dừng. |
| WL-BR-11 | Phép chọn, cột `recorded_at` | Đủ | Phút là phần nguyên từ `recorded_at` đến lúc so, làm tròn xuống. Chênh dưới một phút thì bằng nhau. Ghi lại sau khi gỡ là dòng mới, mốc mới. |
| WL-BR-12 | Phép chọn | Đủ | Khớp bác sĩ hoặc chuyên khoa trên dòng chờ với slot. Chuyên khoa không lấy từ hồ sơ bệnh nhân. |
| WL-BR-13 | Phép chọn | Đủ | Khẩn, rồi Ưu tiên, rồi Thường, rồi số phút, rồi `recorded_at`, rồi `patient_id`. Không có điểm số riêng và không xếp lại lịch người khác. |
| WL-BR-14 | Tin `no_candidate` | Đủ | Không có người phù hợp thì không tạo đề xuất, slot `available`, người khác đặt được. Chỉ nhân viên có tin «không có người chờ phù hợp». |
| WL-BR-15 | Phép chọn, chỉ mục `one_open_offer_per_patient` | Đủ | Người đang giữ đề xuất `open` khác bị bỏ qua. Đề xuất cũ giữ đến khi trả lời hoặc hết hạn. Sự kiện thu hồi nằm ở WL-BR-29. |
| WL-BR-16 | Phép chọn, tin `invalid_type` | Đủ | Hình thức ngoài `in_person` và `online` thì không gửi đề xuất, không tạo lịch, không sửa thành `in_person`. Nhân viên có tin hình thức không hợp lệ. |
| WL-BR-17 | Phép chọn, tin `invalid_target` | Đủ | Đích hoặc slot không còn dùng được thì không chọn ai, không tạo đề xuất. Nhân viên có tin nêu lý do. |
| WL-BR-18 | `waitlist_offers`, tin `invited` | Đủ | Đề xuất và tin mời có tên bệnh nhân, tên bác sĩ, chuyên khoa, ngày, giờ bắt đầu, giờ kết thúc, hình thức của lịch vừa hủy, và `expiresAt`. Chấp nhận không đổi hình thức. |
| WL-BR-19 | Cột `expires_at`, phép so hạn | Đủ | Hạn là lúc tạo cộng 15 phút. Đúng `expiresAt` vẫn còn hạn. Lớn hơn mốc đó là quá hạn. So trong request đã liệt kê ở AC-10.5. Không có việc nền. |
| WL-BR-20 | `POST /api/waitlist-offers/:id/respond`, `appointmentRepository.create` | Đủ | Chấp nhận trong hạn tạo lịch mới `booked` chờ xác nhận, hình thức đúng đề xuất, slot `booked`, gỡ đúng dòng đích. Dòng đích khác vẫn `active`. |
| WL-BR-21 | `POST /api/waitlist-offers/:id/respond` | Một phần | Bệnh nhân của đề xuất chấp nhận hoặc từ chối được. Người khác thì 403 và đề xuất không đổi. Vế nhân viên trả lời thay không có hợp đồng. Quyết định bỏ cùng US-12. |
| WL-BR-22 | `POST /api/waitlist-offers/:id/respond` | Đủ | Chỉ «chấp nhận» và «từ chối». Thiếu hoặc giá trị khác thì 400 «Phản hồi không hợp lệ», đề xuất vẫn `open`. |
| WL-BR-23 | `POST /api/waitlist-offers/:id/respond`, phép chọn | Đủ | Từ chối trong hạn thành `declined`, dòng chờ còn, không xét lại đúng slot. Người đã từ chối hoặc đã quá hạn với slot này ra khỏi tập. Từ chối đề xuất đã kết thúc thì 409, không đụng người đang được xét. |
| WL-BR-24 | Phép so hạn | Đủ | Qua `expiresAt` khi đề xuất còn `open` thì thành `expired`, dòng chờ còn, không xét lại đúng slot, rồi phép chọn người kế nếu còn ít nhất 30 phút. |
| WL-BR-25 | `POST /api/waitlist-offers/:id/respond` | Đủ | Chấp nhận sau khi đã `expired` thì 409 «Đã hết hạn». Không tạo lịch. Đề xuất `open` của người sau giữ nguyên. |
| WL-BR-26 | Tin `exhausted`, phép chọn | Đủ | Hết người thì không tạo lịch, slot `available`, đặt thường được. Tin nhân viên là «đã xét hết danh sách, không ai nhận». |
| WL-BR-27 | `POST /api/waitlist/activations`, các route ghi và xem | Một phần | Sau hủy qua view, phép chọn gửi một đề xuất theo WL-BR-13, không có nút chọn người. Hết hạn hoặc từ chối thì sang người kế. Chấp nhận thì tạo lịch. Ghi, gỡ, đổi mức và xem có hợp đồng. Vế trả lời thay không có. |
| WL-BR-28 | Không có | Chưa có | Quyết định không làm. HT-API-07, HT-API-08, HT-API-09 và HT-API-12 giữ nguyên. Suất có đề xuất `open` vẫn `available` và vẫn có thể nhận 201. Đề xuất không đóng khi lần đặt đó thành công. |
| WL-BR-29 | Không có | Chưa có | Quyết định bỏ. US-13, US-14 và US-15 ngoài tập đã chấm. Không có hợp đồng chỉ người, bỏ qua, hay dừng chuỗi. |
| WL-BR-30 | `POST /api/waitlist-offers/:id/respond` | Đủ | Phản hồi tới đích không còn thật hoặc slot không còn trống: không tạo lịch, đề xuất `closed`, `closedReason` `not_valid`, câu «Không còn hiệu lực». Không mời thêm khi slot không còn trống. |
| WL-BR-31 | `POST /api/waitlist-offers/:id/respond` | Đủ | Chấp nhận trong các điều kiện này thì đề xuất `closed` và không tạo lịch. Từ chối trong các điều kiện này vẫn là `declined`. Slot còn `available` và còn ít nhất 30 phút thì mời người kế. |
| WL-BR-32 | Phép chọn, chấp nhận, chỉ mục một lịch đang hoạt động | Đủ | Ba việc xung đột nằm ở chỉ mục lịch, ở bước bỏ người trùng giờ, và ở hai lời chấp nhận. `bookAppointment` không thêm luật cấm trùng giờ. |
| WL-BR-33 | Phép chọn, `POST /api/waitlist-offers/:id/respond` | Một phần | Lúc chọn thì bỏ người trùng giờ và xét người kế. Lúc chấp nhận mới thấy trùng giờ thì không tạo lịch, không đổi lịch đang có, đề xuất `closed` với `overlap`, rồi mời người kế nếu slot còn trống và còn đủ 30 phút. Câu 2 đã chốt chạm một đầu không tính trùng giờ. Blueprint chưa chép phép so. |
| WL-BR-34 | Phép chọn, `POST /api/waitlist-offers/:id/respond` | Đủ | Đang có lịch hoạt động trên đúng slot thì không tạo đề xuất mới. Đề xuất đã tồn tại, lúc chấp nhận, thành `closed` với `already_on_slot`. Không tạo lịch thứ hai. |
| WL-BR-35 | `POST /api/waitlist-offers/:id/respond`, chỉ mục `one_active_appointment_per_slot` | Một phần | Không có khoảng giây. Hợp đồng ghi người ghi nhận trước có lịch, người sau 409 «Suất đã có người nhận», đề xuất `open` của người sau thành `closed` nếu còn. Câu 6 chốt cửa theo SR01. Hai đề xuất `open` trên một slot vẫn không dựng được. |
| WL-BR-36 | `waitlist_messages`, `GET /api/my-waitlist`, `GET /api/waitlist` | Một phần | Tin trong MedBook, `audience` `patient` hoặc `staff`. Có kind cho mời, chấp nhận, từ chối, quá hạn, không có người, và đã xét hết. Không SMS, không email, không tin bác sĩ. Vế tin khi bị thu hồi không có kind. Câu 4 đã chốt câu trên vùng xem cho năm `closedReason` còn lại. Blueprint và api chưa chép. |
| WL-BR-37 | `waitlist_messages`, `confirmAppointment` | Đủ | Không có `audience` bác sĩ. Tên và chuyên khoa chỉ là nội dung đề xuất, lịch và slot. Xác nhận lịch không tạo tin. |
| WL-BR-38 | `waitlist_messages.status`, `GET /api/waitlist`, `GET /api/my-waitlist` | Một phần | Cột có `not_delivered`. GET nhân viên đưa trạng thái đó lên `patientMessageStatus`. GET bệnh nhân không thêm tin lỗi và không tính lại hạn. Câu 5, theo SR14: không có request ghi. Gửi lại đi cùng quyết định bỏ US-16. |
| WL-BR-39 | `waitlistService`, `patients`, `doctors` | Đủ | Service mới là chỗ giữ luật chờ. Không sửa hồ sơ bệnh nhân, không sửa bác sĩ, không sửa bốn endpoint chỉ đọc. Chấp nhận tạo lịch mới, không có route sửa lịch trên một đề xuất. |

---

## Năm danh sách

### 1. Yêu cầu chưa có thiết kế

Không có story Must nào ở trạng thái Chưa có.

Các vế của story Must chưa có bước trong blueprint và api:

- US-10, vế suất đang có đề xuất chưa kết thúc không hiện là giờ trống và không đặt được theo luồng đặt lịch thường. Quyết định không làm, mục Việc phương án không làm. HT-API-07, HT-API-08, HT-API-09 và HT-API-12 giữ nguyên.
- US-10, AC-10.17. Cùng quyết định. `bookAppointment` vẫn trả 201 khi slot còn `available`, và đề xuất `open` không bị đóng.

Story có tiêu chí mà bản thiết kế không nhận:

- US-12, US-13, US-14, US-15, US-16. Quyết định không thiết kế. `decision.md` không chấm các story này. Blueprint ghi chúng ngoài tập đã chấm và không có hợp đồng.

### 2. Tiêu chí chưa có chỗ đứng

Trong tập Must:

- AC-10.17. Không có bước. Quyết định không làm.
- AC-10.1 và AC-11.3, riêng vế suất đang mời không hiện giờ trống và không đặt được. Chỗ còn lại của hai tiêu chí có trong luồng kích hoạt và trong `GET /api/waitlist`.
- AC-10.7, riêng câu khi ngày trong quá khứ hoặc đã qua giờ bắt đầu. Chỗ không gửi đã có trong phép chọn. Kind `past_start` là câu 3, chưa có trong blueprint và api.
- AC-03.2, riêng đường làm tin thành `not_delivered`. Chỗ đọc của bệnh nhân có trên `GET /api/my-waitlist`. Câu 5 đã chốt: không có request ghi, ca kiểm cài bản ghi.
- AC-04.5, riêng cửa để người thứ hai gửi chấp nhận. Câu 409 và chỉ mục một lịch đang hoạt động có trong hợp đồng.
- AC-03.3 và AC-09.2, riêng kết cục thu hồi. Không có trạng thái và không có kind tin cho việc dừng chuỗi. Năm câu `closed` còn lại đã có lời ở câu 4, chưa nằm trong blueprint và api.

Ngoài tập Must, quyết định bỏ vì story không được chấm:

- AC-12.1, AC-12.2, AC-12.3, AC-12.5, AC-12.6.
- AC-12.4, riêng nửa nhân viên. Nửa bệnh nhân có trên `POST /api/waitlist-offers/:id/respond`.
- AC-13.1, AC-13.2, AC-13.3, AC-13.4.
- AC-14.1, AC-14.2, AC-14.3.
- AC-15.1, AC-15.2, AC-15.3.
- AC-16.2.
- AC-16.1 và AC-16.3, riêng request ghi `not_delivered`. Chỗ đọc và phép so hạn có sẵn. Câu 5 đã chốt: không có request ghi.

AC-12.7 có chỗ đứng trên route phản hồi.

### 3. Quy tắc bị bỏ

- WL-BR-28, toàn bộ. Quyết định không làm, cùng vế giờ trống và chặn đặt của US-10.
- WL-BR-29, toàn bộ. Quyết định bỏ cùng US-13, US-14, US-15.
- WL-BR-21, riêng vế nhân viên trả lời thay. Quyết định bỏ cùng US-12. Vế bệnh nhân tự trả lời và vế người không đủ quyền còn trên route phản hồi.
- WL-BR-27, riêng vế trả lời thay. Các vế tự chọn, hết hạn, từ chối, chấp nhận, ghi, gỡ, đổi mức và xem còn trong hợp đồng.
- WL-BR-36, riêng tin khi đề xuất bị thu hồi. Các việc mời, chấp nhận, từ chối, quá hạn, không có người và đã xét hết còn kind tin.
- WL-BR-38, riêng gửi lại trong hạn đang chạy. Quyết định bỏ cùng US-16. Vế ghi tin chưa tới đã chốt ở câu 5: không có request ghi.

HT-BR-05 và HT-BR-12 giữ điều kiện của API đang chạy. Vế danh sách chờ trong cột phải giữ của hai mã đó đi theo WL-BR-28, nên cũng không có trong bản này.

### 4. Thành phần hoặc hợp đồng không phục vụ yêu cầu nào

Không có.

Đã soát phần dùng lại, phần mở rộng, ba thành phần thêm mới, ba bảng, bốn chỉ mục mới, bảy route mới, và các HT-API mà `api.md` ghi là luồng US-10 chỉ gọi. Mỗi mục trỏ được về ít nhất một story Must, một tiêu chí, hoặc một quy tắc trong các bảng trên.

### 5. Câu còn mở

Không còn câu chưa có lời. Sáu câu trả ở mục Người quyết.

`blueprint.md` và `api.md` vẫn còn chữ `Cần xác nhận` ở các chỗ cũ. Lượt này không sửa hai file đó. Pha hiện thực lấy lời ở mục Người quyết, không bịa lại.

Q01–Q57 trong nhật ký đều `Answered`. Không story Must nào còn phụ thuộc câu `Open` của nhật ký.

---

## Người quyết

Dấu của người dùng, 2026-12-09. Tổ điều phối lịch khám, ủy quyền trong lượt này.

| # | Lời |
| --- | --- |
| 1 | Không xét người kế. AC-10.16 và Q32 chỉ cấm tạo đề xuất mới và cấm lịch thứ hai. Nhánh «xét người kế» đã được viết ở AC-10.14, cho lịch khác trùng giờ, không phải lịch đang có trên đúng slot. Suất đã có một lịch đang hoạt động thì lượt chọn đó dừng: không đề xuất, không lịch mới, lịch đang có giữ nguyên. Không tin `no_candidate`, không tin `exhausted`, không kind mới. |
| 2 | Chạm đúng một đầu không tính trùng giờ và không tính chồng slot. Trùng khi giờ bắt đầu của khoảng này đứng trước giờ kết thúc của khoảng kia, và ngược lại. Suất 08:00–08:30 và suất 08:30–09:00 của cùng bác sĩ không chồng. Lịch kết thúc đúng giờ bắt đầu của suất thì người đó không bị bỏ vì trùng giờ. Áp AC-10.11, AC-10.14, WL-BR-03, WL-BR-33. |
| 3 | Ngày trong quá khứ và đã qua giờ bắt đầu dùng một câu. Kind `past_start`, nội dung «suất không được mời vì đã qua giờ bắt đầu». Không dùng câu dưới 30 phút. Không dùng hai câu của US-11. Không tạo đề xuất. Slot vẫn `available`. WL-BR-02 vẫn cấm gửi ở cả ba trường hợp. |
| 4 | Trên vùng xem, đề xuất `closed` không hiện là từ chối. `not_valid` giữ «không còn hiệu lực». `entry_removed`: «dòng chờ đã được gỡ». `overlap`: «trùng giờ với lịch đang có». `not_on_list`: «không còn trong danh sách chờ». `slot_not_for_offer`: «suất không còn dành cho đề xuất này». `already_on_slot`: «đã có lịch trên suất này». Không thêm kind tin. Thu hồi của US-15 vẫn không có trạng thái. |
| 5 | Lấy dấu SR14. Không có request của bản này ghi `not_delivered`. Tin do route tạo là `recorded`. AC-03.2 dựng bằng dòng đã cài `not_delivered`: bệnh nhân vẫn thấy đề xuất và hạn đã ghi, không có tin lỗi; nhân viên thấy `patientMessageStatus`. Không có hợp đồng gửi lại. |
| 6 | Không mở đề xuất thứ hai. Không nới `one_open_offer_per_slot`. Người không đứng trên đề xuất vẫn 403. Cửa lấy đúng SR01. Hai request chấp nhận cùng một đề xuất `open`: lời ghi nhận trước thành `accepted` và có lịch, lời sau 409 «Đề xuất đã kết thúc». Một lời chấp nhận và một lần đặt thường HT-API-12 trên slot còn `available`: nếu đặt thường ghi lịch trước thì lời chấp nhận rollback, đề xuất `open` thành `closed` với `not_valid`, 409 «Suất đã có người nhận», không mời người kế. Nếu chấp nhận ghi lịch trước, HT-API-12 giữ câu 409 của đường đặt cũ. |
