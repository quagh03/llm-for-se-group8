Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T02

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T02 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Ba mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T02, `blueprint.md` mục 1 và mục Đồng thời, `traceability.md` mục Người quyết, `impact-analysis.md`, `10-nguyen-tac-va-rang-buoc.md`, ngữ cảnh T01 đã chốt, `src/repositories/appointmentRepository.js`, `src/repositories/slotRepository.js`, `src/repositories/doctorRepository.js`, `src/db/pool.js`.

T02 thêm `src/repositories/waitlistRepository.js`: câu đọc và câu ghi cho ba bảng của T01, mọi giá trị đi qua `$1, $2, …`. Có câu cập nhật đề xuất `update … where id = $1 and status = 'open' returning id`. Repository không chọn mã HTTP và không quyết định ai được mời.

## Story và tiêu chí

| Thông tin | Liên quan tới T02 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-01 … US-11 | Chỗ SQL của mọi story Must. T02 không thực thi luật ghi, chọn người, xem, hay trả lời. | Thêm file repository. | Task T02. |
| AC-04, AC-05, AC-10.5, SR04 | Câu cập nhật có điều kiện là nền: đổi đề xuất khi còn `open`, trả về dòng đã đổi. Nhánh không có dòng trả về là việc của service, không thuộc T02. | Thêm câu `update … where id = $1 and status = 'open' returning id`. | Task T02. Blueprint mục Đồng thời, bước 3 của thứ tự khóa. SR04. |
| AC-01.5, AC-06.4, AC-10.1, AC-10.15 | Bốn chỉ mục đã có ở T01. T02 không tạo chỉ mục và không nới chỉ mục. | Dùng lại chỉ mục T01. | Task T01 đã chốt. Task T02, cột Dữ liệu: không thêm cột vào bảng cũ. |

## Quy tắc phải nằm trong câu SQL

| Thông tin | Liên quan tới T02 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc IV | Mọi giá trị trong câu mới đi qua `$1, $2, …`. Không nối chuỗi giá trị vào SQL. | Áp vào file mới. | Nguyên tắc IV. Task T02. |
| Nguyên tắc III | Repository không chọn mã HTTP và không chứa luật ai được mời. | File mới không có mã HTTP, không có phép chọn. | Nguyên tắc III. Task T02. |
| Nguyên tắc V | Câu cập nhật đề xuất đổi khi đúng `status = 'open'` và trả về dòng đã đổi. Khóa dòng slot và lịch không viết lại ở file này: `slotRepository.findForUpdate` và `appointmentRepository.findForUpdate` đang có. | Thêm câu cập nhật có điều kiện. Hai hàm khóa đang có dùng lại. | Nguyên tắc V. Blueprint thứ tự khóa. Task T02. |
| WL-BR-28, WL-BR-29 | Không có câu SQL cho chặn đặt thường, chỉ người, bỏ qua, hay dừng chuỗi. | Không thêm. | Task-plan mục Ngoài task. Traceability: hai mã bị bỏ hoặc không làm. |

Danh sách hàm và câu SQL nằm ở mục Người chốt. Cột ba bảng lấy đúng ngữ cảnh T01 đã chốt. Không thêm cột.

## Giao diện

Không có thành phần giao diện. `public/index.html`, `patient.js`, `staff.js`, `main.js` không đổi. Căn cứ: task T02, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T02 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlistService`, bảy route | Chưa gọi file này ở T02. File chỉ được service gọi. | Không thêm service, không thêm route. | Task T02, cột Dịch vụ và Hợp đồng. Blueprint hàng `waitlistRepository`. |
| `appointmentRepository.findForUpdate`, `create`, `findDetailedById` | Khóa một lịch theo id, ghi lịch, đọc lịch kèm tên. `findDetailedById` đang trả `patientPhone`. T02 không sửa câu select đó. | Dùng lại. Không sửa. | Blueprint thực thể dùng lại và mục Đồng thời. Task T02: đọc `appointments` qua repository đang có khi cần khóa hoặc tên. |
| `slotRepository.findForUpdate`, `updateStatus` | Khóa slot và, ở task sau, đổi `slots.status`. T02 không gọi `updateStatus`. | Dùng lại. Không sửa. | Blueprint. Task T02. |
| `doctorRepository.listSpecializations`, `searchDoctors` | Hai hàm đang có. Không có hàm đọc một bác sĩ theo id. | Dùng lại đúng hai hàm đó. Không thêm hàm vào file này. | `doctorRepository.js`. Task T02: không thêm cột; hồ sơ không nói thêm hàm vào repository cũ. |
| `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot`, HT-API-01 … HT-API-16 | Giữ nguyên thân và hợp đồng. | Dùng lại. | Blueprint mở đầu. Task-plan mục Ngoài task. |

Không có `patientRepository` trong mã đang có. Hồ sơ không nói tạo file đó.

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T02 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlist_entries`, `waitlist_offers`, `waitlist_messages` | Đọc và ghi qua câu tham số hóa. Cột, null, mặc định, CHECK và bốn chỉ mục là T01 đã chốt. | Thêm câu SQL trên bảng đã có. Không đổi DDL. | Task T02. Ngữ cảnh T01. |
| `patients`, `doctors`, `specializations`, `slots`, `appointments` | Đọc qua repository đang có khi cần khóa hoặc tên. Không thêm cột. | Dùng lại. | Task T02, cột Dữ liệu. Blueprint thực thể dùng lại. |
| `slots.status`, `appointments.status` | T02 không đổi hai trạng thái. Tạo đề xuất không đổi `slots.status` là việc service, không có lệnh đổi trong repository mới nếu hồ sơ không nêu câu đó. | Không thêm câu đổi `slots.status`. | Blueprint mục Đồng thời. Task T02 không nêu câu đổi slot. |

## File mã cần đọc

| File | Liên quan tới T02 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/repositories/appointmentRepository.js` | Mẫu câu tham số, `findForUpdate(client, id)`, `create(client, …)`, `confirmBooked` dùng `update … where … and status = 'booked' returning id`. | Không sửa. Đọc mẫu. | Nguyên tắc IV. Blueprint. |
| `src/repositories/slotRepository.js` | `findForUpdate(client, slotId)` khóa dòng slot. | Không sửa. | Blueprint thứ tự khóa. |
| `src/repositories/doctorRepository.js` | Hàm đang có chỉ liệt kê chuyên khoa và tìm bác sĩ. | Không sửa. | Task T02. |
| `src/db/pool.js` | `query` và `getClient`. Service mở giao dịch bằng `getClient`, không phải repository. | Dùng lại. Không sửa. | Blueprint hàng `pool.getClient`. |
| `src/db/migrate.js` | Ba bảng và bốn chỉ mục đã chốt ở T01. | Không sửa ở T02. | Task T02 phụ thuộc T01. |
| `server.js`, `tests/api.test.js` | T02 không thêm route và không thêm test. 14 test không gọi repository này. | Không sửa. | Task-plan: ca kiểm là T20 … T34. Nguyên tắc I. |

Câu đang có cùng kiểu cập nhật có điều kiện, trong `appointmentRepository.js`:

```sql
update appointments set status = 'confirmed' where id = $1 and status = 'booked' returning id
```

Câu T02 phải có, đúng chữ task và blueprint, là câu đề xuất `update … where id = $1 and status = 'open' returning id`. Các cột `set` nằm ở mục Người chốt.

## Quy ước và ràng buộc áp vào T02

| Thông tin | Liên quan tới T02 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc II | Không thêm thư viện. | Giữ `pg` qua `pool` đang có. | Nguyên tắc II. Task-plan mục Ngoài task. |
| Nguyên tắc III | Repository không nhận `req` và không trả mã HTTP. | Áp vào file mới. | Nguyên tắc III. |
| Nguyên tắc VII | Chỗ câu SQL chưa được ghi thì dừng, không chọn câu rồi xem như đã chốt. | Bản nháp đã ghi ba mục mở. Người chốt đã trả lời. C3 lấy lời đó, không mở lại. | Nguyên tắc VII. |
| Nguyên tắc VIII | Không thêm test ở task này. | Không thêm file test. | Task-plan: T01 … T19 chỉ hiện thực. |
| Lỗi tiếng Việt, không lộ SQL | Áp khi service bắt lỗi. T02 không sửa middleware `server.js`. | Không đổi middleware. | Blueprint mục Đồng thời. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T02: T01. T03 và T05 đứng sau T02 và không thuộc việc của task này. Căn cứ: bảng task và mục T02.

Rủi ro đã có trong hồ sơ, không mở thành việc mới:

| Thông tin | Liên quan tới T02 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Vi phạm chỉ mục mà service không bắt sẽ ra `error.message` của PostgreSQL qua middleware hiện có. | T02 không sửa middleware và không viết service. | Không đổi `server.js`. | Impact-analysis hàng middleware lỗi. Blueprint: middleware không sửa. |
| `findDetailedById` trả `patientPhone`. | T02 không sửa câu select đó. Service bỏ số điện thoại là việc task sau. | Không sửa `appointmentRepository.js`. | Blueprint thực thể dùng lại. SR10. |

## Người chốt

Dấu của người dùng, 2026-12-09. Ba mục mở của bản nháp. Mẫu lấy từ `appointmentRepository`: hàm ghi và hàm khóa nhận `client` của giao dịch do service mở; giá trị đi qua `$1, $2, …`. Mọi hàm mới của file này nhận `client` làm đối số đầu, kể cả câu đọc, để câu đọc thấy đúng giao dịch đang mở. Không hàm nào trong file này gọi `query` của pool.

Không thêm hàm vào `appointmentRepository`, `slotRepository`, `doctorRepository`. Không tạo `patientRepository`. Câu đọc một bệnh nhân, một bác sĩ, một chuyên khoa, một slot, và câu khóa nhiều lịch của một bệnh nhân đặt trong `waitlistRepository.js`. Ba file cũ giữ nguyên export.

| # | Lời |
| --- | --- |
| 1 | Đúng các hàm dưới đây, không thêm hàm khác. Luật thứ tự ưu tiên, phép so giờ, và mã HTTP không nằm trong file này. |
| 2 | Chữ ký là `async function tên(client, …)`. Hàm ghi trả `result.rows[0]` hoặc `null` khi `returning` không có dòng. Hàm đọc một dòng trả dòng hoặc `null`. Hàm đọc nhiều dòng trả mảng. |
| 3 | Ba câu đọc đích nằm trong file mới, không sửa repository cũ. Không lấy `phone`. |

Đích và hồ sơ, để biết dòng có thật. Không trả số điện thoại.

```sql
select id, name from patients where id = $1
select id, name, specialization_id from doctors where id = $1
select id, name from specializations where id = $1
```

`findPatientById`, `findDoctorById`, `findSpecializationById`.

Dòng chờ.

```sql
insert into waitlist_entries (patient_id, doctor_id, specialization_id, priority)
values ($1, $2, $3, $4)
returning id

select id, patient_id, doctor_id, specialization_id, priority, recorded_at, status
from waitlist_entries
where id = $1

select id, patient_id, doctor_id, specialization_id, priority, recorded_at, status
from waitlist_entries
where status = 'active'
order by recorded_at, id

update waitlist_entries
set priority = $2
where id = $1 and status = 'active'
returning id

update waitlist_entries
set status = 'removed'
where id = $1 and status = 'active'
returning id
```

`insertEntry`, `findEntryById`, `listActiveEntries`, `updateEntryPriority`, `markEntryRemoved`. `status` và `recorded_at` lúc ghi lấy mặc định của T01. `doctor_id` hoặc `specialization_id` được phép `null` đúng CHECK một đích. Thứ tự Khẩn, Ưu tiên, Thường là việc service, không ghi vào `order by`.

Đề xuất. Câu cập nhật có điều kiện đúng chữ task: chỉ đổi khi còn `open`, trả `id` hoặc không có dòng.

```sql
insert into waitlist_offers (
  source_appointment_id, patient_id, entry_id, slot_id,
  doctor_id, specialization_id, date, start_time, end_time, type, expires_at
) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
returning id

update waitlist_offers
set status = $2, closed_reason = $3
where id = $1 and status = 'open'
returning id

select id, slot_id, patient_id, entry_id, status
from waitlist_offers
where entry_id = $1 and status = 'open'

select id from waitlist_offers
where patient_id = $1 and status = 'open'

select id from waitlist_offers
where slot_id = $1 and status = 'open'

select id, status from waitlist_offers
where patient_id = $1 and slot_id = $2 and status in ('declined', 'expired')
```

`insertOffer`, `updateOfferIfOpen`, `findOpenOfferByEntryId`, `findOpenOfferByPatientId`, `findOpenOfferBySlotId`, `listDeclinedOrExpiredForPatientSlot`. `status` lúc ghi lấy mặc định `'open'`. `closed_reason` lúc ghi là `null`. Khi `status` mới không phải `closed`, `$3` là `null`. Khi `status` mới là `closed`, `$3` là một trong sáu mã T01.

Tin.

```sql
insert into waitlist_messages (
  audience, patient_id, offer_id, slot_id, source_appointment_id, kind
) values ($1, $2, $3, $4, $5, $6)
returning id
```

`insertMessage`. `status` lấy mặc định `'recorded'`. `patient_id` và `offer_id` được phép `null`.

Chuỗi đã có, để kích hoạt gọi lại không tạo đề xuất đầu.

```sql
select id from waitlist_offers where source_appointment_id = $1
union all
select id from waitlist_messages where source_appointment_id = $1
limit 1
```

`findChainBySourceAppointment`. Có dòng thì chuỗi đã có. Không có thì chưa có.

Slot và lịch đọc trong giao dịch chờ. Không sửa `findForUpdate` đang có. Khóa một slot và khóa một lịch theo id vẫn là hai hàm cũ.

```sql
select s.id, s.doctor_id, s.date, s.start_time, s.end_time, s.status,
       d.id as doctor_exists, d.specialization_id, d.name as doctor_name,
       sp.id as specialization_exists, sp.name as specialization_name
from slots s
left join doctors d on d.id = s.doctor_id
left join specializations sp on sp.id = d.specialization_id
where s.id = $1

select id, doctor_id, date, start_time, end_time, status
from slots
where doctor_id = $1
order by date, start_time, id

select a.id, a.patient_id, a.slot_id, a.status, a.type
from appointments a
where a.patient_id = $1 and a.status in ('booked', 'confirmed')
order by a.id

select a.id, a.patient_id, a.slot_id, a.status, a.type
from appointments a
where a.patient_id = $1 and a.status in ('booked', 'confirmed')
order by a.id
for update

select id from appointments
where slot_id = $1 and status in ('booked', 'confirmed')

select a.id, a.patient_id, a.slot_id, a.status, a.type,
       s.doctor_id, s.date, s.start_time, s.end_time, s.status as slot_status,
       d.id as doctor_exists, d.specialization_id
from appointments a
join slots s on s.id = a.slot_id
left join doctors d on d.id = s.doctor_id
where a.id = $1
```

`findSlotRow`, `listSlotsByDoctor`, `listActiveAppointmentsByPatient`, `lockActiveAppointmentsByPatient`, `listActiveAppointmentsOnSlot`, `findAppointmentForActivation`. Câu `for update` chỉ dùng ở giao dịch chấp nhận, sau khi service đã khóa slot. Câu đọc lịch để so trùng giờ lúc chọn người không có `for update`. Không lấy `phone`.

Ba câu đọc để trả JSON. Định dạng chuỗi nằm ở mục Người chốt của T06. File này chỉ việc `to_char` trong câu select, cùng chỗ `appointmentSelect` đang định dạng ngày giờ. Service không định dạng lại.

`listEntriesForRead(client, patientId)`. `patientId` null thì mọi dòng `active`. Có giá trị thì chỉ bệnh nhân đó và chỉ `active`.

```sql
select e.id, e.patient_id as "patientId", p.name as "patientName",
       e.doctor_id as "doctorId", e.specialization_id as "specializationId",
       e.priority, e.status,
       to_char(e.recorded_at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' as "recordedAt"
from waitlist_entries e
join patients p on p.id = e.patient_id
where e.status = 'active'
  and ($1::int is null or e.patient_id = $1)
order by e.recorded_at, e.id
```

`listOffersForRead(client, patientId)`. `patientId` null thì mọi đề xuất. Có giá trị thì chỉ người đó, gồm đề xuất đã kết thúc. Kèm tin bệnh nhân của đề xuất để lấy `patientMessageStatus`; bản bệnh nhân không trả trường đó, việc bỏ trường là service.

```sql
select o.id, o.patient_id as "patientId", p.name as "patientName",
       d.name as "doctorName", sp.name as specialization,
       to_char(o.date, 'YYYY-MM-DD') as date,
       to_char(o.start_time, 'HH24:MI') as "startTime",
       to_char(o.end_time, 'HH24:MI') as "endTime",
       o.type, o.status, o.closed_reason as "closedReason", o.slot_id as "slotId",
       to_char(o.expires_at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' as "expiresAt",
       pm.status as "patientMessageStatus"
from waitlist_offers o
join patients p on p.id = o.patient_id
left join doctors d on d.id = o.doctor_id
left join specializations sp on sp.id = o.specialization_id
left join lateral (
  select status from waitlist_messages
  where offer_id = o.id and audience = 'patient'
  order by id desc
  limit 1
) pm on true
where ($1::int is null or o.patient_id = $1)
order by o.id
```

`listMessagesForRead(client, audience, patientId)`.

```sql
select id, audience, kind, status,
       slot_id as "slotId", offer_id as "offerId",
       to_char(created_at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' as "createdAt"
from waitlist_messages
where audience = $1
  and ($2::int is null or patient_id = $2)
order by id
```

`Asia/Ho_Chi_Minh` chỉ để ra chuỗi giờ tường của mốc tuyệt đối. Không cộng 7 giờ vào `date`, `start_time`, `end_time`. Ba cột đó dùng `to_char` như `appointmentSelect`.
