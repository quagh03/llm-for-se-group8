Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Hợp đồng mới

> **Bước:** B4 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Xác nhận:** người dùng, 2026-12-09
> **Phương án:** 2. Chỉ các hợp đồng mà `waitlist.routes.js` thêm. HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.
> **Nguồn:** `blueprint.md`, mục Người chọn của `decision.md`, hồ sơ yêu cầu đã chốt.

Mọi route dưới đây đi qua `demoAuth`. Thiếu header, header không phải số, hoặc không có người dùng thì 401 với đúng ba câu đang có: «Thiếu tài khoản demo», «Tài khoản demo không hợp lệ», «Không tìm thấy tài khoản demo». Route không quyết định dòng nào là của người gọi. Việc đó nằm trong `waitlistService`.

Thành công bọc trong `data`. Tạo mới trả 201. Lỗi trả `{ "error": "<câu tiếng Việt>" }`. Không trả số điện thoại, mật khẩu, tên bảng, tên ràng buộc, hay câu của PostgreSQL.

`priority` trong JSON là `urgent`, `high` hoặc `normal`. Nghĩa lần lượt là Khẩn, Ưu tiên, Thường. `type` là `in_person` hoặc `online`. `expiresAt` và `recordedAt` là ISO 8601 có đuôi `+07:00`. `date` là `YYYY-MM-DD`. `startTime` và `endTime` là `HH:MM`, giờ tường Việt Nam.

Đề xuất trong `data`:

```json
{
  "id": 1,
  "patientId": 2,
  "patientName": "Nguyễn A",
  "doctorName": "Trần B",
  "specialization": "Nội",
  "date": "2026-12-20",
  "startTime": "09:00",
  "endTime": "09:30",
  "type": "in_person",
  "expiresAt": "2026-12-08T22:15:00+07:00",
  "status": "open",
  "closedReason": null
}
```

`status` là `open`, `accepted`, `declined`, `expired` hoặc `closed`. Với `closed` và `closedReason` là `not_valid`, vùng xem hiện «không còn hiệu lực». Các `closedReason` còn lại: câu hiện trên vùng xem là Cần xác nhận ở `blueprint.md`, và không hiện là từ chối.

Dòng chờ trong `data`: `id`, `patientId`, `patientName`, `doctorId`, `specializationId`, `priority`, `recordedAt`, `status`. Đúng một trong `doctorId` và `specializationId` khác null. Không có số điện thoại.

Tin trong `data`: `id`, `audience`, `kind`, `status`, `slotId`, `offerId`, `createdAt`. Tin `audience` `patient` chỉ xuất hiện trong hợp đồng của chính bệnh nhân đó. Tin nhân viên chỉ xuất hiện trong hợp đồng nhân viên.

GET của bệnh nhân và GET của nhân viên, cùng phản hồi và gỡ dòng, chạy phép so hạn trước khi trả. Đề xuất `open` đã qua `expiresAt` thành `expired` trong request đó, rồi mời người kế nếu còn ít nhất 30 phút. Đúng bằng `expiresAt` vẫn là `open`.

## POST /api/waitlist-entries

Bệnh nhân tự ghi một đích, hoặc nhân viên ghi giúp.

**Cách gọi:** `POST /api/waitlist-entries`, có header.

**Vai được gọi:** bệnh nhân hoặc nhân viên. Người chưa đăng nhập dừng ở 401.

**Dữ liệu vào:**

- Bệnh nhân: `{ "doctorId": <số> }` hoặc `{ "specializationId": <số> }`. `patientId` lấy từ `req.user.patientId`. Không đọc mức từ body.
- Nhân viên: thêm `patientId` bắt buộc. Không gửi mức thì lưu `normal`. Có gửi mức thì vẫn lưu `normal`. Khẩn và Ưu tiên chỉ qua hợp đồng gán mức.

**Dữ liệu ra:** 201, `data` là dòng chờ `active`, `priority` `normal`, `recordedAt` là lúc ghi.

**Lỗi:**

| HTTP | Câu | Khi | Dữ liệu |
| --- | --- | --- | --- |
| 400 | Thiếu đích | Không có `doctorId` và không có `specializationId` | Không tạo dòng |
| 400 | Không ghi cả bác sĩ và chuyên khoa | Cả hai đích cùng có | Không tạo dòng |
| 400 | Thiếu bệnh nhân | Nhân viên không gửi `patientId` | Không tạo dòng |
| 403 | Không đủ quyền | Bệnh nhân gửi `patientId` của người khác. Hoặc người gọi không phải bệnh nhân và không phải nhân viên | Không tạo dòng. Dòng đang có không đổi |
| 404 | Không tìm thấy bệnh nhân | `patientId` không có hồ sơ | Không tạo dòng |
| 404 | Không tìm thấy bác sĩ | `doctorId` không có | Không tạo dòng |
| 404 | Không tìm thấy chuyên khoa | `specializationId` không có | Không tạo dòng |
| 409 | Đã có dòng chờ cho đích này | Còn dòng `active` cùng bệnh nhân và cùng đích, kể cả hai request cùng lúc | Dòng cũ giữ nguyên `recordedAt` |

## POST /api/waitlist-entries/:id/remove

Gỡ một dòng chờ.

**Cách gọi:** `POST /api/waitlist-entries/:id/remove`, body rỗng, có header.

**Vai được gọi:** bệnh nhân với dòng của mình; nhân viên với mọi dòng.

**Dữ liệu vào:** mã dòng trên đường dẫn. `:id` không đọc ra số thì coi là không tìm thấy.

**Dữ liệu ra:** 200, `data` là dòng đã `removed`.

Nếu dòng đang giữ đề xuất `open`: trong cùng giao dịch, đề xuất thành `closed` với `closedReason` `entry_removed`, không tạo lịch, không tính là từ chối. Slot còn `available` và còn ít nhất 30 phút thì tạo nhiều nhất một đề xuất cho người kế và ghi tin tương ứng. Slot không còn `available` thì không mời. Dòng đích khác của bệnh nhân không đổi.

**Lỗi:**

| HTTP | Câu | Khi | Dữ liệu |
| --- | --- | --- | --- |
| 403 | Không đủ quyền | Bệnh nhân gỡ dòng của người khác | Dòng không đổi. Đề xuất không đổi |
| 404 | Không tìm thấy dòng chờ | Không có mã đó | Không đổi |
| 409 | Dòng chờ không còn | Dòng đã `removed` | Không gọi phép chọn |

## POST /api/waitlist-entries/:id/priority

Gán hoặc đổi mức.

**Cách gọi:** `POST /api/waitlist-entries/:id/priority`, có header.

**Vai được gọi:** nhân viên.

**Dữ liệu vào:** `{ "priority": "<mức>" }` với mức là `urgent`, `high` hoặc `normal`.

**Dữ liệu ra:** 200, `data` là dòng với mức đã lưu. Không ghi người đã đổi mức và không đòi lý do.

**Lỗi:**

| HTTP | Câu | Khi | Dữ liệu |
| --- | --- | --- | --- |
| 400 | Mức ưu tiên không hợp lệ | Thiếu `priority`, hoặc giá trị ngoài ba mã | Dòng không đổi |
| 403 | Không đủ quyền | Bệnh nhân gọi, kể cả trên dòng của mình | Mức không thành Khẩn và không thành Ưu tiên |
| 404 | Không tìm thấy dòng chờ | Không có mã đó | Không đổi |
| 409 | Dòng chờ không còn | Dòng đã `removed` | Không đổi mức |

## GET /api/my-waitlist

Bệnh nhân xem phần của mình.

**Cách gọi:** `GET /api/my-waitlist`, có header.

**Vai được gọi:** bệnh nhân.

**Dữ liệu vào:** không có body. Không có tham số chọn bệnh nhân khác.

**Dữ liệu ra:** 200.

```json
{
  "data": {
    "entries": [],
    "offers": [],
    "messages": []
  }
}
```

`entries` chỉ dòng `active` của bệnh nhân đang đăng nhập. `offers` gồm đề xuất đang mở và đề xuất đã kết thúc của chính người đó. `messages` chỉ tin `audience` `patient` của người đó. Tin `not_delivered` không sinh thêm một tin lỗi. `expiresAt` trên đề xuất là hạn đã ghi, không tính lại. Không có dòng hay đề xuất của người khác.

**Lỗi:**

| HTTP | Câu | Khi |
| --- | --- | --- |
| 403 | Không đủ quyền | Nhân viên gọi |

## GET /api/waitlist

Nhân viên xem toàn bộ.

**Cách gọi:** `GET /api/waitlist`, có header.

**Vai được gọi:** nhân viên.

**Dữ liệu vào:** không có body.

**Dữ liệu ra:** 200, `data.entries` là mọi dòng `active`, `data.offers` là mọi đề xuất, `data.messages` là tin `audience` `staff`. Mỗi đề xuất `open` cho biết suất đang mời ai. Tin `not_delivered` của một đề xuất hiện kèm đề xuất đó để nhân viên thấy tin chưa tới; bệnh nhân không nhận tin lỗi này qua hợp đồng của mình.

Khi một suất còn đề xuất `open`, `messages` của suất đó không kèm `no_candidate` và không kèm `exhausted`. Mỗi đề xuất có thêm `patientMessageStatus`: `recorded` hoặc `not_delivered`, lấy từ tin `audience` `patient` của đề xuất đó. Vùng xem nhân viên dùng trường này để thấy tin chưa tới. Hợp đồng của bệnh nhân không có trường này.

**Lỗi:**

| HTTP | Câu | Khi |
| --- | --- | --- |
| 403 | Không đủ quyền | Bệnh nhân gọi |

## POST /api/waitlist/activations

Cửa chọn người sau hủy thành công. Route hủy không gọi hợp đồng này.

**Cách gọi:** `POST /api/waitlist/activations`, có header.

**Vai được gọi:** bệnh nhân, với lịch đã hủy của mình; nhân viên, với mọi lịch đã hủy.

**Dữ liệu vào:** `{ "appointmentId": <số> }`.

**Dữ liệu ra:**

- Bệnh nhân, khi hàm đã chạy xong và không lỗi: 200 `{ "data": { "ok": true } }`. Không kèm đề xuất của người khác và không kèm ghi chú chỉ dành cho nhân viên.
- Nhân viên, khi vừa tạo một đề xuất: 201 `{ "data": { "offer": { }, "message": { } } }`.
- Nhân viên, khi không tạo đề xuất: 200 `{ "data": { "offer": null, "message": { } } }`. `message.kind` là một trong `no_candidate`, `exhausted`, `under_30`, `invalid_type`, `invalid_slot`, `invalid_target`.
- Nhân viên, khi lịch này đã có chuỗi: 200 với đề xuất `open` hiện có, hoặc `offer` null và tin kết cục đã ghi. Không tạo thêm đề xuất đầu và không ghi thêm tin.

Lỗi của hợp đồng này trả trên response của chính nó. Response mà HT-API-16 đã trả không đổi.

**Lỗi:**

| HTTP | Câu | Khi | Dữ liệu |
| --- | --- | --- | --- |
| 400 | Thiếu appointmentId | Không có mã, hoặc mã không đọc ra số | Không chọn người |
| 403 | Không đủ quyền | Bệnh nhân gửi lịch của bệnh nhân khác | Không chọn người |
| 404 | Không tìm thấy lịch hẹn | Không có lịch | Không chọn người |
| 409 | Chỉ chọn người cho lịch đã hủy | Lịch đang `booked` hoặc `confirmed` | Không đề xuất, không tin |

## POST /api/waitlist-offers/:id/respond

Bệnh nhân chấp nhận hoặc từ chối đề xuất của mình. US-12 không có hợp đồng: nhân viên gọi thì không trả lời thay.

**Cách gọi:** `POST /api/waitlist-offers/:id/respond`, có header.

**Vai được gọi:** bệnh nhân đứng trên đề xuất.

**Dữ liệu vào:** `{ "choice": "chấp nhận" }` hoặc `{ "choice": "từ chối" }`. Không có lựa chọn thứ ba.

**Dữ liệu ra:**

- Chấp nhận trong hạn, kể cả đúng `expiresAt`, khi các điều kiện của AC-04.1 còn đúng: 200. `data.offer.status` là `accepted`. `data.appointment` gồm `id`, `status` `booked`, `type` đúng đề xuất, `slotId`, `date`, `startTime`, `endTime`, `doctorName`, `specialization`. Không kèm số điện thoại và không kèm mật khẩu. Hình thức không bị đổi lúc nhận. Slot của suất là `booked`. Dòng chờ đúng đích là `removed`. Dòng đích khác còn. Có một tin bệnh nhân là lịch đã đặt chờ xác nhận và một tin nhân viên là lịch mới.
- Từ chối trong hạn, kể cả đúng `expiresAt`: 200. `data.offer.status` là `declined`. Không có lịch mới. Dòng chờ vẫn `active`. Response không kèm đề xuất của người kế. Người kế, nếu phép chọn tạo được, thấy đề xuất của mình ở `GET /api/my-waitlist`. Nhân viên thấy người đó ở `GET /api/waitlist`. Không gửi được người kế thì nhân viên có tin của nhánh không gửi, và response của người từ chối vẫn chỉ có đề xuất `declined` của chính họ. Tin của họ là đã kết thúc, kết cục đã từ chối. Tin nhân viên là đã sang ai khi có người kế.

**Lỗi:**

| HTTP | Câu | Khi | Dữ liệu |
| --- | --- | --- | --- |
| 400 | Phản hồi không hợp lệ | Thiếu `choice`, hoặc khác hai giá trị trên | Đề xuất vẫn `open`. Không tạo lịch. Không suy ra chấp nhận hay từ chối |
| 403 | Không đủ quyền | Người gọi không phải bệnh nhân của đề xuất, kể cả nhân viên | Đề xuất không đổi. Không tạo lịch |
| 404 | Không tìm thấy đề xuất | Không có mã, hoặc `:id` không đọc ra số | Không đổi |
| 409 | Đã hết hạn | Chấp nhận khi đề xuất đã `expired` trước request này | Đề xuất giữ `expired`. Không tạo lịch. Đề xuất `open` của người đang được xét sau giữ nguyên |
| 409 | Đề xuất đã kết thúc | Từ chối khi đề xuất không còn `open`. Hoặc chấp nhận lần hai khi chính đề xuất đó đã `accepted` | Đề xuất không đổi. Suất không đổi. Không đụng người đang được xét |
| 409 | Suất đã có người nhận | Người ghi nhận sau trong hai lời chấp nhận, khi người kia đã có lịch | Người sau không có lịch. Đề xuất `open` của người sau, nếu có, thành `closed` |

Trong request chấp nhận hoặc từ chối, nếu thời điểm hiện tại đã qua `expiresAt` lúc đề xuất còn `open`: đề xuất thành `expired`, phép chọn người kế chạy theo AC-10.5, và lựa chọn vừa gửi không thành chấp nhận cũng không thành từ chối. Chấp nhận thì 409 «Đã hết hạn». Từ chối thì 409 «Đề xuất đã kết thúc».

Chấp nhận trong hạn bị từ chối vì nghiệp vụ, không tạo lịch, đề xuất đang `open` thì thành `closed`:

| HTTP | Câu | `closedReason` | Mời người kế |
| --- | --- | --- | --- |
| 409 | Không còn hiệu lực | `not_valid` khi slot, bác sĩ, chuyên khoa hoặc bệnh nhân không còn thật, hoặc slot không còn trống | Không, khi slot không còn trống |
| 409 | Không nhận chấp nhận | `not_on_list`, `overlap`, hoặc `slot_not_for_offer` | Chỉ khi slot vẫn `available` và lần gửi còn ít nhất 30 phút |
| 409 | Không nhận chấp nhận | `already_on_slot` | Không. Lịch đang có trên slot giữ nguyên |

Từ chối trong hạn khi người đó không còn trong danh sách, đã trùng giờ, hoặc suất không còn dành cho đề xuất: vẫn 200, đề xuất `declined`, không tạo lịch, lịch đang có không đổi. Slot còn `available` và còn ít nhất 30 phút thì mời người kế. Slot không còn `available` thì không mời.

## Hợp đồng đang có mà luồng US-10 chỉ gọi

Luồng chính gọi các hợp đồng dưới đây và không sửa chúng.

| Mã | Cách luồng gọi | Giữ nguyên |
| --- | --- | --- |
| HT-API-16 `POST /api/appointments/:id/cancel` | Bước hủy trong `patient.js` và `staff.js`, trước lời gọi kích hoạt | Request rỗng, body lịch đã hủy, 404 «Không tìm thấy lịch hẹn», 403 «Không đủ quyền», 409 «Lịch hẹn đã bị hủy» |
| HT-API-06 `GET /api/doctors` | `medbook:reload` tải lại bác sĩ của bệnh nhân | Query và `availableSlots` |
| HT-API-13 `GET /api/my-appointments` | `medbook:reload` tải lại lịch của bệnh nhân | Chỉ lịch của người đang đăng nhập |
| HT-API-14 `GET /api/appointments` | `medbook:reload` tải lại lịch của nhân viên | Kèm tên và số điện thoại như hiện tại |
| HT-API-09 `GET /api/slots` | `medbook:reload` tải lại slot của nhân viên | Không thêm ghi chú |

HT-API-01 … HT-API-05, HT-API-07, HT-API-08, HT-API-10 … HT-API-12 và HT-API-15 không nằm trong các bước của luồng này và không bị sửa. HT-API-12 vẫn là đường đặt thường: slot `available` vẫn có thể nhận 201.
