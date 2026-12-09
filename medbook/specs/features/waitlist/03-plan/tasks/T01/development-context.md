Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T01

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T01 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Bảy mục Cần xác nhận đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T01, hồ sơ yêu cầu đã chốt, `blueprint.md` mục 3, `traceability.md` mục Người quyết, `impact-analysis.md`, `10-nguyen-tac-va-rang-buoc.md`, `src/db/migrate.js`, `src/db/seed.js`, `server.js`, `tests/api.test.js`.

T01 thêm `waitlist_entries`, `waitlist_offers`, `waitlist_messages` và bốn chỉ mục duy nhất một phần vào `src/db/migrate.js`, bằng `create … if not exists`. Chạy migrate nhiều lần vẫn xong. Câu mới không ghi đè dòng người dùng đã tạo.

## Story và tiêu chí

| Thông tin | Liên quan tới T01 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-01 … US-11 là chỗ lưu của vòng Must. US-12 … US-16 không có bảng riêng. | Ba bảng là dữ liệu của vòng đó. T01 không thực thi luật ghi, chọn người, xem, hay trả lời. | Thêm bảng. Không thêm bảng cho story ngoài vòng. | Task T01. Task-plan mục Ngoài task. |
| AC-01.5, AC-06.4: lần ghi sau cho cùng bệnh nhân và cùng đích còn dòng thì bị từ chối; dòng cũ và mốc chờ giữ nguyên. | Hai chỉ mục một dòng `active` theo đích là lớp chặn ở cơ sở dữ liệu. Việc trả 409 và câu tiếng Việt không thuộc T01. | Thêm hai chỉ mục. | Task T01. AC-01.5, AC-06.4. Blueprint mục Đồng thời: hai lần ghi cùng lúc, một lần thành, một dòng, `recorded_at` không đổi. |
| AC-01.3: sau khi gỡ, đăng ký lại cùng đích tạo dòng mới. | Phần dòng của hai chỉ mục là `status = 'active'`. Dòng `removed` không chiếm khóa. | Thêm chỉ mục đúng phần dòng đó. | Blueprint bảng chỉ mục. AC-01.3. |
| AC-10.15: một bệnh nhân không có hai đề xuất chưa kết thúc; đề xuất cũ giữ đến khi trả lời, hết hạn, hoặc bị thu hồi. | `one_open_offer_per_patient` trên `(patient_id)` với `status = 'open'`. | Thêm chỉ mục. | Task T01. AC-10.15. WL-BR-15. |
| AC-10.1: đúng một đề xuất đầu cho suất vừa hủy. | `one_open_offer_per_slot` trên `(slot_id)` với `status = 'open'`. Người quyết câu 6: không nới chỉ mục này. | Thêm chỉ mục. Không nới. | Task T01. Blueprint bảng chỉ mục. Impact-analysis hàng US-10 AC-10.1, AC-10.15. Người quyết câu 6. |
| AC-10.12: mức ngoài Khẩn, Ưu tiên, Thường vẫn lưu được để lần chọn bỏ qua và nhân viên sửa sau. | `priority` không có CHECK ba giá trị. | Thêm cột không CHECK ba giá trị. | Task T01. Blueprint cột `priority`. AC-10.12. |
| AC-10.18: dòng thiếu mức vẫn được xét và được coi là Thường. | Blueprint: thiếu mức lưu `null`. Việc coi `null` là Thường nằm ở phép chọn, không thuộc T01. | Cột cho phép `null` theo blueprint. | Blueprint cột `priority`. AC-10.18. |
| AC-10.7 và Người quyết câu 3: ngày trong quá khứ hoặc đã qua giờ bắt đầu không tạo đề xuất; kind là `past_start`. | Tập `kind` của blueprint cộng thêm `past_start`. Không thêm kind cho năm `closed_reason` còn lại. | Thêm giá trị vào tập cột `kind`. | Task T01. Người quyết câu 3 và câu 4. Traceability: blueprint chưa liệt kê `past_start`; lời hiện thực là Người quyết. |

## Quy tắc phải nằm trong chỗ lưu

| Thông tin | Liên quan tới T01 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-04, WL-BR-06: một dòng là một bệnh nhân và đúng một đích, bác sĩ hoặc chuyên khoa. | Cột `patient_id`, `doctor_id`, `specialization_id`. Đúng một trong hai cột đích có giá trị, bằng CHECK ở mục Người chốt. | Thêm cột và CHECK đó. | WL-BR-04, WL-BR-06. Blueprint `waitlist_entries`. Người chốt mục 3. |
| WL-BR-09: ba mức nằm trên dòng chờ, không ghi vào hồ sơ bệnh nhân. | Cột `priority` trên `waitlist_entries`. Không thêm cột vào `patients`. Ánh xạ đã ghi: `urgent` Khẩn, `high` Ưu tiên, `normal` Thường. | Thêm cột trên bảng mới. `patients` giữ nguyên. | WL-BR-09. Blueprint thực thể dùng lại. |
| WL-BR-15 | Chỉ mục `one_open_offer_per_patient`. | Thêm. | WL-BR-15. AC-10.15. |
| Nguyên tắc V: ràng buộc sống còn có chỉ mục duy nhất ở cơ sở dữ liệu. | Bốn chỉ mục là lớp đó. Giao dịch, khóa dòng, và `update … where status = 'open'` không thuộc T01. | Thêm bốn chỉ mục. | Nguyên tắc V. Impact-analysis hàng AC-01.5, AC-06.4 và hàng AC-10.1, AC-10.15. |
| WL-BR-18: đề xuất giữ bệnh nhân, bác sĩ, chuyên khoa, ngày, giờ bắt đầu, giờ kết thúc, hình thức, hạn. | Các cột tương ứng trên `waitlist_offers`, gồm `expires_at` và `type` (`in_person` hoặc `online`). Tên người không phải cột. | Thêm cột. | WL-BR-18. Blueprint `waitlist_offers`. |
| WL-BR-36: tin trong MedBook, `audience` `patient` hoặc `staff`. Không SMS, email, tin bác sĩ. | Bảng `waitlist_messages`. Không cột số điện thoại, không cột mật khẩu. | Thêm bảng đúng các cột blueprint. | WL-BR-36. Blueprint đoạn sau bảng tin. |
| WL-BR-38 và Người quyết câu 5: cột có `not_delivered`; không có request ghi giá trị đó; tin do route tạo là `recorded`. | Cột `status`, mặc định `recorded`, nhận `recorded` hoặc `not_delivered`. T01 không thêm request ghi. | Thêm cột và mặc định đã ghi. | Blueprint cột `status`. Người quyết câu 5. Task-plan mục Ngoài task. |
| WL-BR-02 | Không thành CHECK hay chỉ mục. Kind `past_start` là chỗ lưu câu đã chốt. | Chỉ thêm mã `kind`. | Người quyết câu 3. WL-BR-02. |
| HT-BR-07, HT-BR-08 và chỉ mục `one_active_appointment_per_slot` | Giữ nguyên. T01 không sửa chỉ mục này và không thêm trạng thái cho `slots` hay `appointments`. | Dùng lại. | Blueprint mở đầu và thực thể dùng lại. |

Bốn chỉ mục, đúng tên và phần dòng trong blueprint:

| Tên | Khóa | Phần dòng |
| --- | --- | --- |
| `one_active_waitlist_entry_per_patient_doctor` | `(patient_id, doctor_id)` | `status = 'active'` và `doctor_id` không rỗng |
| `one_active_waitlist_entry_per_patient_specialization` | `(patient_id, specialization_id)` | `status = 'active'` và `specialization_id` không rỗng |
| `one_open_offer_per_patient` | `(patient_id)` | `status = 'open'` |
| `one_open_offer_per_slot` | `(slot_id)` | `status = 'open'` |

Hồ sơ không nêu chỉ mục thứ năm. `source_appointment_id` dùng chung cho cả chuỗi; không có chỉ mục duy nhất trên cột đó.

Giá trị trạng thái cột phải chứa, theo blueprint mục 3:

- Dòng chờ `status`: `active`, `removed`.
- Đề xuất `status`: `open`, `accepted`, `declined`, `expired`, `closed`.
- `closed_reason` rỗng khi không phải `closed`. Sáu mã service sẽ ghi: `not_valid`, `entry_removed`, `overlap`, `not_on_list`, `slot_not_for_offer`, `already_on_slot`.
- Tin `kind`: `invited`, `accepted`, `declined`, `expired`, `no_candidate`, `exhausted`, `under_30`, `invalid_type`, `invalid_slot`, `invalid_target`, và `past_start`.
- Tin `audience`: `patient`, `staff`. Tin `status`: `recorded`, `not_delivered`, mặc định `recorded`.

Chuyển trạng thái trong bảng «Trạng thái và chuyển» của blueprint là việc của task sau. T01 chỉ tạo cột chứa các giá trị đó.

## Giao diện

Không có thành phần giao diện. `public/index.html`, `patient.js`, `staff.js`, `main.js` không đổi. Căn cứ: task T01, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T01 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlistService`, repository, bảy route mới | Chưa tạo ở T01. | Không đổi. | Task T01, cột Dịch vụ và Hợp đồng. |
| `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot`, HT-API-01 … HT-API-16 | Giữ nguyên thân và hợp đồng. | Dùng lại. | Blueprint mở đầu. Task-plan mục Ngoài task. |
| `one_active_appointment_per_slot` | Lớp cuối cho hai lịch đang hoạt động. | Dùng lại, không sửa. | Blueprint mở đầu. Nguyên tắc I. |
| Bắt vi phạm chỉ mục và trả câu tiếng Việt | Việc của service. Middleware lỗi trong `server.js` không sửa. | Không đổi ở T01. | Blueprint mục Đồng thời. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T01 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlist_entries` | Một bệnh nhân, đúng một đích. Cột: `id`, `patient_id` khóa ngoại tới `patients`, `doctor_id`, `specialization_id`, `priority`, `recorded_at` kiểu `timestamptz`, `status`. | Thêm. | Blueprint mục 3. |
| `waitlist_offers` | Một lời mời cho một suất. Cột: `id`, `source_appointment_id`, `patient_id`, `entry_id` còn trỏ sau khi dòng bị gỡ, `slot_id`, `doctor_id`, `specialization_id`, `date`, `start_time`, `end_time`, `type`, `expires_at`, `status`, `closed_reason`. | Thêm. | Blueprint mục 3. |
| `waitlist_messages` | Tin tách khỏi đề xuất. Cột: `id`, `audience`, `patient_id` rỗng với tin nhân viên, `offer_id` rỗng khi tin nhân viên không gắn đề xuất, `slot_id`, `source_appointment_id`, `kind`, `status`, `created_at`. | Thêm. | Blueprint mục 3. |
| `users`, `patients`, `doctors`, `specializations`, `slots`, `appointments` | Đọc ở các task sau. Không thêm cột. Trạng thái slot vẫn `available` hoặc `booked`. Trạng thái lịch vẫn `booked`, `confirmed`, `cancelled`. | Dùng lại. | Blueprint thực thể dùng lại. |
| `src/db/seed.js` | Không có câu ghi vào ba bảng mới. Nạp lại không đụng dòng chờ, đề xuất, hay tin người dùng đã tạo. | Dùng lại, không sửa. | Task T01. Blueprint phần Mở rộng. |
| Tạo đề xuất không đổi `slots.status` | Không thêm lệnh đổi trạng thái slot trong migrate. | Không đổi `slots`. | Blueprint mục Đồng thời. |

`recorded_at` là kiểu duy nhất blueprint ghi bằng tên kiểu PostgreSQL: `timestamptz`.

## File mã cần đọc

| File | Liên quan tới T01 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/db/migrate.js` | Chỗ đặt ba bảng và bốn chỉ mục, trong `migrate()`, cùng kiểu `create … if not exists` đang có. | Đổi: thêm câu mới. Các bảng và chỉ mục cũ giữ nguyên. | Task T01. Blueprint hàng `db/migrate.js`. |
| `src/db/seed.js` | `resetData` đang `truncate` sáu bảng cũ `restart identity cascade`. `seed` ghi các bảng đó, có `on conflict do update`. | Không sửa. Đọc để không thêm câu ghi. | Task T01. Blueprint. |
| `src/db/pool.js` | `migrate` dùng `pool` từ đây. | Dùng lại. | `migrate.js` gọi `pool.query`. |
| `server.js` | `migrateAndSeed` gọi `migrate()` rồi `seed()`. Khởi động đi qua hàm này. | Không sửa. | `server.js` hàm `migrateAndSeed`. Nguyên tắc I. |
| `tests/api.test.js` | 14 test. `before` và `beforeEach` gọi `migrateAndSeed({ reset: true })`. | Không sửa. 14 test phải còn xanh. | Nguyên tắc I. Impact-analysis hàng `tests/api.test.js`. Task-plan: ca kiểm mới là T20 … T34. |

Chỉ mục một phần đang có trong `src/db/migrate.js`, là kiểu câu T01 đi cùng trong file này:

```sql
create unique index if not exists one_active_appointment_per_slot
  on appointments(slot_id)
  where status in ('booked', 'confirmed');
```

Đoạn nạp lại trong `src/db/seed.js` mà T01 không được sửa:

```sql
truncate table
  appointments,
  slots,
  doctors,
  specializations,
  users,
  patients
restart identity cascade;
```

## Quy ước và ràng buộc áp vào T01

| Thông tin | Liên quan tới T01 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc IV: SQL thuần, không ORM, không query builder. | DDL viết trong `migrate.js`, cùng một chuỗi SQL đang có. | Đổi nội dung chuỗi đó bằng câu `create`. | Nguyên tắc IV. Impact-analysis hàng `migrate.js`, `seed.js`. |
| Nguyên tắc II: chỉ `express` và `pg`. | Không thêm thư viện để tạo bảng. | Giữ ngăn xếp. | Nguyên tắc II. Task-plan mục Ngoài task. |
| PostgreSQL 16. | Chỉ mục một phần và `create … if not exists` chạy trên bản này. | Dùng lại ngăn xếp. | Ràng buộc kỹ thuật trong `10-nguyen-tac-va-rang-buoc.md`. |
| Khởi tạo chạy lại nhiều lần, không ghi đè dữ liệu người dùng hoặc phiên trước đã tạo. | `if not exists`. Câu mới không ghi đè dòng đã có. | Áp vào câu thêm trong `migrate.js`. | Ràng buộc kỹ thuật. Task T01. |
| Nguyên tắc I | Thêm bảng không đổi request, response, mã lỗi của 16 endpoint. 14 test cũ vẫn xanh. | Không sửa test, không sửa endpoint. | Nguyên tắc I. |
| Nguyên tắc VII | Chỗ DDL chưa được ghi thì dừng, ghi Cần xác nhận, không chọn kiểu hay ràng buộc rồi xem như đã chốt. | Bản nháp đã ghi bảy mục mở. Người chốt đã trả lời. C3 lấy lời đó, không mở lại. | Nguyên tắc VII. Mục Người chốt. |
| Nguyên tắc VIII | Ca kiểm tiêu chí và ca đồng thời của chỉ mục không nằm trong T01. | Không thêm test ở task này. | Task-plan: T01 … T19 chỉ hiện thực; ca kiểm là T20 … T34. |
| Lỗi mới bằng tiếng Việt, không lộ SQL | Áp khi service bắt vi phạm chỉ mục. T01 không sửa middleware `server.js`. | Không đổi middleware. | Ràng buộc kỹ thuật. Blueprint mục Đồng thời. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T01: không có. T02 đứng sau T01 và không thuộc việc của task này. Căn cứ: bảng task và mục T01.

Rủi ro đã có trong hồ sơ, không mở thành việc mới:

| Thông tin | Liên quan tới T01 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Vi phạm chỉ mục mà service không bắt sẽ ra `error.message` của PostgreSQL qua middleware hiện có. | T01 tạo chỉ mục. T01 không sửa middleware và không viết service. | Không đổi `server.js`. | Impact-analysis hàng middleware lỗi. Blueprint: middleware không sửa. |
| `seed` đang ghi đè lịch mẫu mỗi lần nạp (HT-GAP-01). | Câu mới của T01 không được ghi đè dòng người dùng. `seed.js` không được thêm câu ghi vào ba bảng. | Không sửa `seed.js`. | Impact-analysis hàng `migrate.js`, `seed.js`. Task T01. |

Sáu câu trong mục Người quyết đã có lời. Blueprint và `api.md` còn chữ Cần xác nhận cũ; T01 lấy lời đã chốt, không mở lại. Căn cứ: task-plan đoạn đầu; traceability mục 5 và mục Người quyết.

| Câu | Với T01 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| 3 | Thêm `past_start` vào tập `kind`. | Đổi tập giá trị so với danh sách trong blueprint. | Người quyết câu 3. Task T01. |
| 4 | Không thêm kind tin cho các `closed_reason`. | Không thêm mã `kind`. | Người quyết câu 4. |
| 5 | Cột `not_delivered` vẫn có. Không có request ghi. Mặc định `recorded`. | Thêm cột đúng blueprint. | Người quyết câu 5. |
| 6 | Tạo `one_open_offer_per_slot` và không nới nó. | Thêm chỉ mục. | Người quyết câu 6. |
| 1, 2 | Không đổi hình bảng. | Không đưa vào DDL. | Người quyết câu 1, câu 2. |

## Người chốt

Dấu của người dùng, 2026-12-09. Bảy mục mở của bản nháp. Kiểu và mệnh đề lấy đúng cột đang có trong `src/db/migrate.js`: `serial` cho khóa, `integer references …(id)` không kèm `on delete` hay `on update`, `varchar(20)` cho mã, `date` và `time` cho giờ tường, `timestamptz not null default now()` cho mốc ghi. `priority` vẫn không CHECK. Không sửa `seed.js`.

| # | Lời |
| --- | --- |
| 1 | Kiểu cột như ba bảng dưới. Không thêm cột ngoài blueprint. |
| 2 | Cột blueprint ghi «rỗng khi…» thì được `null`, không mặc định. Cột còn lại `not null`. Mặc định chỉ ba chỗ: `recorded_at` và `waitlist_messages.created_at` là `now()`; `waitlist_entries.status` là `'active'`; `waitlist_offers.status` là `'open'`; `waitlist_messages.status` là `'recorded'`. `priority` không mặc định, để thiếu mức còn lưu `null`. `type` và `expires_at` không mặc định: service ghi giá trị lấy từ lịch hủy và hạn đã tính. |
| 3 | CHECK trên `waitlist_entries`: `(doctor_id is not null and specialization_id is null) or (doctor_id is null and specialization_id is not null)`. |
| 4 | Mọi cột id trỏ tới một dòng đã có tên trong blueprint đều là khóa ngoại, cùng kiểu `integer references bảng(id)` đang có. `patient_id` tới `patients`. `doctor_id` tới `doctors`. `specialization_id` tới `specializations`. `slot_id` tới `slots`. `source_appointment_id` tới `appointments`. `entry_id` tới `waitlist_entries`. `offer_id` tới `waitlist_offers`. Không khóa ngoại tới `users`. |
| 5 | CHECK tập giá trị đã liệt kê cho `waitlist_entries.status`, `waitlist_offers.status`, `waitlist_offers.type`, `waitlist_messages.audience`, `waitlist_messages.kind` (gồm `past_start`), `waitlist_messages.status`. `closed_reason` rỗng khi `status` khác `closed`, và khi `closed` thì là một trong sáu mã. `priority` không CHECK. |
| 6 | Không ghi `on delete`, không ghi `on update`. PostgreSQL giữ `NO ACTION`, cùng mọi khóa ngoại đang có. Không `CASCADE`. Gỡ dòng chờ là đổi `status` sang `removed`, không xóa dòng, nên `entry_id` còn trỏ. |
| 7 | Không sửa `seed.js`, không thêm ba bảng vào câu `truncate`, không thêm câu `insert` vào ba bảng. `seed()` lúc khởi động không gọi `resetData`, nên không đụng dòng chờ, đề xuất, hay tin. `reset: true` (test và `db:seed --reset`) vẫn là xóa sạch: `truncate … cascade` đang có sẽ kéo theo ba bảng mới vì khóa ngoại tới `patients` và các bảng bị truncate. Chấp nhận hệ quả đó. Mười bốn test cũ không đọc ba bảng này. |

`waitlist_entries`. CHECK đúng một đích ở mục 3.

| Cột | Kiểu | Null | Mặc định | Khác |
| --- | --- | --- | --- | --- |
| `id` | `serial` | không | | khóa chính |
| `patient_id` | `integer` | không | | `references patients(id)` |
| `doctor_id` | `integer` | có | | `references doctors(id)` |
| `specialization_id` | `integer` | có | | `references specializations(id)` |
| `priority` | `varchar(20)` | có | | không CHECK |
| `recorded_at` | `timestamptz` | không | `now()` | |
| `status` | `varchar(20)` | không | `'active'` | `check (status in ('active', 'removed'))` |

`waitlist_offers`.

| Cột | Kiểu | Null | Mặc định | Khác |
| --- | --- | --- | --- | --- |
| `id` | `serial` | không | | khóa chính |
| `source_appointment_id` | `integer` | không | | `references appointments(id)` |
| `patient_id` | `integer` | không | | `references patients(id)` |
| `entry_id` | `integer` | không | | `references waitlist_entries(id)` |
| `slot_id` | `integer` | không | | `references slots(id)` |
| `doctor_id` | `integer` | không | | `references doctors(id)`. Ảnh chụp lúc tạo, WL-BR-18 |
| `specialization_id` | `integer` | không | | `references specializations(id)`. Ảnh chụp lúc tạo, WL-BR-18 |
| `date` | `date` | không | | |
| `start_time` | `time` | không | | |
| `end_time` | `time` | không | | |
| `type` | `varchar(20)` | không | | `check (type in ('in_person', 'online'))` |
| `expires_at` | `timestamptz` | không | | |
| `status` | `varchar(20)` | không | `'open'` | `check (status in ('open', 'accepted', 'declined', 'expired', 'closed'))` |
| `closed_reason` | `varchar(20)` | có | | `check ((status <> 'closed' and closed_reason is null) or (status = 'closed' and closed_reason in ('not_valid', 'entry_removed', 'overlap', 'not_on_list', 'slot_not_for_offer', 'already_on_slot')))` |

`waitlist_messages`. `slot_id` và `source_appointment_id` không được blueprint ghi là rỗng; mọi `kind` đã liệt kê đều thuộc một suất trong chuỗi kích hoạt, nên cả hai `not null`.

| Cột | Kiểu | Null | Mặc định | Khác |
| --- | --- | --- | --- | --- |
| `id` | `serial` | không | | khóa chính |
| `audience` | `varchar(20)` | không | | `check (audience in ('patient', 'staff'))` |
| `patient_id` | `integer` | có | | `references patients(id)`. Rỗng với tin nhân viên |
| `offer_id` | `integer` | có | | `references waitlist_offers(id)`. Rỗng khi tin nhân viên không gắn đề xuất |
| `slot_id` | `integer` | không | | `references slots(id)` |
| `source_appointment_id` | `integer` | không | | `references appointments(id)` |
| `kind` | `varchar(20)` | không | | `check (kind in ('invited', 'accepted', 'declined', 'expired', 'no_candidate', 'exhausted', 'under_30', 'invalid_type', 'invalid_slot', 'invalid_target', 'past_start'))` |
| `status` | `varchar(20)` | không | `'recorded'` | `check (status in ('recorded', 'not_delivered'))` |
| `created_at` | `timestamptz` | không | `now()` | |

Bốn chỉ mục, cùng kiểu câu đang có, đặt sau ba bảng trong `migrate()`:

```sql
create unique index if not exists one_active_waitlist_entry_per_patient_doctor
  on waitlist_entries (patient_id, doctor_id)
  where status = 'active' and doctor_id is not null;

create unique index if not exists one_active_waitlist_entry_per_patient_specialization
  on waitlist_entries (patient_id, specialization_id)
  where status = 'active' and specialization_id is not null;

create unique index if not exists one_open_offer_per_patient
  on waitlist_offers (patient_id)
  where status = 'open';

create unique index if not exists one_open_offer_per_slot
  on waitlist_offers (slot_id)
  where status = 'open';
```

Thứ tự `create table if not exists`: `waitlist_entries`, rồi `waitlist_offers`, rồi `waitlist_messages`, vì khóa ngoại trỏ xuôi. Câu mới nằm trong chuỗi SQL của `migrate()`, sau chỉ mục `one_active_appointment_per_slot`. Bảng và chỉ mục cũ giữ nguyên.
