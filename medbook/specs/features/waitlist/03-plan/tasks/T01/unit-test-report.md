Trạng thái: Đã chốt

# T01 — Báo cáo test

> **Bước:** C4 · **Chức năng:** waitlist · **Task:** T01 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện và người kiểm thử
> **Lệnh:** `npm test`
> **Cơ sở dữ liệu:** `postgres://medbook:medbook@localhost:55432/medbook` — đúng địa chỉ bài tập trong README. Volume Postgres được tạo trong phiên này, rồi bị test xóa sạch theo khuôn sẵn có.

Development-context ghi ca kiểm tiêu chí và ca đồng thời của chỉ mục không nằm trong T01, và không sửa `tests/api.test.js`. Bước C4 của quy trình lại đòi một đường chính, một ngoại lệ, và lệnh test của dự án. Hai hồ sơ lệch nhau.

Quyết định khi duyệt, ghi ở cuối file: không viết ca HTTP của T20–T34, không sửa `tests/api.test.js`. Có viết `tests/waitlist-schema.test.js` vì 14 test cũ không đọc ba bảng mới; không có ca nào thì không thể nói chỉ mục đã được quan sát. Ca đồng thời ở file này là hai câu `insert` song song vào chỉ mục vừa tạo, không phải hai request HTTP.

`npm test` chạy mỗi file một lúc (`--test-concurrency=1`). Node chạy các file song song theo mặc định. Hai file cùng `truncate` một cơ sở dữ liệu sẽ làm 14 test cũ không còn xác định. Gộp ca mới vào `tests/api.test.js` thì đụng câu cấm sửa file đó. Cờ này không đổi khẳng định của test và không đổi `DATABASE_URL`.

## Tình huống đã kiểm

14 test trong `tests/api.test.js` vẫn xanh. Chúng bảo vệ hợp đồng đang chạy. Chúng không đọc ba bảng mới.

Các ca dưới đây nằm trong `tests/waitlist-schema.test.js`. Kết quả là lần chạy cuối, sau khi CHECK `closed_reason` đã có `is not null`.

| Test | Tình huống | Căn cứ | Kỳ vọng | Kết quả |
| --- | --- | --- | --- | --- |
| four waitlist indexes and the appointment index are present | Sau migrate, năm tên chỉ mục có trong `pg_indexes` | Tên bốn chỉ mục của T01; HT-BR-07, HT-BR-08 giữ `one_active_appointment_per_slot` | Đủ năm tên | Pass |
| running migrate again keeps a waitlist row and its recorded_at | Ghi một dòng rồi gọi `migrate()` lần nữa | Mục tiêu T01; khởi tạo chạy lại không ghi đè | Cùng `id`, cùng `recorded_at`, `status` vẫn `active` | Pass |
| seed without reset does not insert or delete waitlist rows | `seed()` không `reset` | Lời 7: seed không ghi vào ba bảng | Trước seed, ba bảng trống. Sau seed, dòng đã ghi còn, hai bảng kia vẫn trống | Pass |
| reset still completes when a waitlist row exists and then clears it | Có dòng chờ rồi `seed({ reset: true })` | Lời 7: `truncate … cascade` kéo theo ba bảng | Lệnh xong, không còn dòng chờ | Pass |
| a doctor entry defaults to active and stores a null or unlisted priority | Thiếu mức, và mức `later` | AC-10.18, AC-10.12; mặc định `active` | Null được lưu; `later` được lưu; `status` là `active` | Pass |
| one patient can wait for two doctors and for one specialization | Ba đích khác nhau | WL-BR-04: một dòng một đích, không phải một dòng cho mọi đích | Ba dòng `active` | Pass |
| an entry with both targets or with neither target is rejected | Cả hai đích, hoặc không đích nào | Lời 3; WL-BR-04, WL-BR-06 | Cả hai lần bị từ chối, không còn dòng | Pass |
| a second active entry for the same patient and doctor is rejected | Hai dòng `active` cùng bệnh nhân, cùng bác sĩ | AC-01.5, AC-06.4 | Lần hai bị từ chối; dòng đầu giữ `id`, mức, `recorded_at` | Pass |
| a removed doctor entry does not block a new active entry | Đổi dòng đầu sang `removed` rồi ghi lại | AC-01.3 | Dòng mới `active`, `id` khác | Pass |
| a second active entry for the same patient and specialization is rejected | Hai dòng `active` cùng chuyên khoa | Chỉ mục chuyên khoa; AC-01.5 | Lần hai bị từ chối; dòng đầu giữ `recorded_at` | Pass |
| a removed specialization entry does not block a new active entry | Dòng chuyên khoa `removed` rồi ghi lại | AC-01.3 | Dòng mới được tạo | Pass |
| a second open offer for the same patient is rejected | Hai đề xuất `open`, hai suất, một bệnh nhân | AC-10.15, WL-BR-15 | Lần hai bị từ chối; đề xuất đầu vẫn `open` | Pass |
| a second open offer for the same slot is rejected | Hai bệnh nhân, một suất, cả hai `open` | AC-10.1; lời câu 6 | Lần hai bị từ chối; một dòng `open` | Pass |
| an offer that is no longer open does not occupy the unique indexes | Đề xuất chuyển `declined`, rồi đề xuất `open` khác trên cùng suất | Phần dòng `status = 'open'` | Đề xuất mới được tạo | Pass |
| closed_reason is empty unless the offer is closed with one of the six codes | `open` kèm lý do; `closed` thiếu lý do; `closed` kèm mã lạ; `closed` kèm `slot_not_for_offer` | Lời 5 | Ba trường hợp đầu bị từ chối. Mã hợp lệ được lưu | Pass |
| an offer type outside in_person and online is rejected | `type` là `phone` | CHECK `type` đã chốt | Bị từ chối | Pass |
| an entry status outside active and removed is rejected | `status` là `waiting` | CHECK trạng thái dòng chờ | Bị từ chối | Pass |
| a message stores past_start, rejects an unknown kind, and defaults to recorded | Tin nhân viên `past_start`; tin `not_delivered`; `kind` là `sms` | Lời câu 3; lời câu 5; WL-BR-36 | `past_start` lưu, mặc định `recorded`, `patient_id` và `offer_id` rỗng. `not_delivered` lưu được. `sms` bị từ chối | Pass |
| two concurrent active inserts for the same patient and doctor leave one row | Hai `insert` cùng lúc | AC-01.5; nguyên tắc V | Đúng một lần thành, một dòng `active` | Pass |
| two concurrent active inserts for the same specialization leave one row | Hai `insert` chuyên khoa cùng lúc | Chỉ mục chuyên khoa; nguyên tắc V | Đúng một dòng `active` | Pass |
| two concurrent open offers for one patient leave one open offer | Hai đề xuất `open` cùng lúc, một bệnh nhân | AC-10.15, WL-BR-15 | Đúng một đề xuất `open` | Pass |
| two concurrent open offers for one slot leave one open offer | Hai đề xuất `open` cùng lúc, một suất | AC-10.1; lời câu 6 | Đúng một đề xuất `open` | Pass |

Lần chạy cuối: `npm test`, 36 pass, 0 fail, khoảng 1271 ms. `npx eslint src/db/migrate.js tests/waitlist-schema.test.js tests/api.test.js` và `npm run lint` đều thoát mã 0.

Trước khi sửa CHECK, ca `closed_reason` fail: đề xuất `closed` với lý do null vẫn được ghi. Đã sửa mã cho khớp quy tắc chữ, không sửa kỳ vọng của ca, rồi chạy lại. Ca đó sau cùng pass.

## Quy tắc và tiêu chí đã phủ

Đã phủ ở lớp cơ sở dữ liệu: WL-BR-04, WL-BR-06, WL-BR-09, WL-BR-15, WL-BR-18, WL-BR-36; AC-01.3, AC-01.5, AC-06.4, AC-10.1 ở phần một đề xuất `open` trên một suất, AC-10.12, AC-10.15, AC-10.18; bốn chỉ mục; `past_start`; sáu mã `closed_reason`; nguyên tắc I qua 14 test cũ; nguyên tắc V qua bốn ca đồng thời của chỉ mục.

Ca không kiểm câu HTTP, câu tiếng Việt, hay quyền gọi. Những việc đó không có trong T01.

## Phụ thuộc đã giả lập

Không giả lập. Test dùng PostgreSQL và `migrate` / `seed` của dự án. `insertOffer` lấy ngày và giờ từ suất mẫu để khóa ngoại hợp lệ. `source_appointment_id` luôn là lịch mẫu số 1. Ca này không khẳng định bệnh nhân của đề xuất phải trùng bệnh nhân của lịch. Quy tắc khớp đó không thuộc T01.

## Tình huống chưa kiểm

Không kiểm xóa một bệnh nhân đang có dòng chờ. DDL không ghi `on delete`; PostgreSQL giữ `NO ACTION`. Chưa có ca chạy lệnh `delete`. Không kiểm mọi mã `kind` và mọi mã `closed_reason` từng cái một; đã kiểm một mã hợp lệ dài nhất (`slot_not_for_offer`, 18 ký tự, vừa `varchar(20)`), một mã lạ, và `past_start`. Không kiểm hai request HTTP đồng thời. Chưa có route.

## Giả định

Không có. Ca đồng thời quan sát hai câu SQL song song trên pool thật, không giả định thời điểm khóa.

## Duyệt

Người phân tích, 2026-12-09.

Hai hồ sơ lệch: development-context cấm thêm test trong T01; bước C4 đòi test của chính task. Tôi không chọn hồ sơ nào bằng cách im lặng. Câu cấm được viết để T01 không nuốt ca HTTP của T20–T34 và không sửa `tests/api.test.js`. Giữ nguyên câu đó đến mức không có một ca nào thì 14 test cũ sẽ được hiểu nhầm là đã chứng minh bốn chỉ mục. Chúng không đọc ba bảng mới.

- [x] Mỗi ca mới trỏ một tiêu chí hoặc một quy tắc của task, kể cả quy tắc chỗ lưu đã chốt trong development-context. 14 ca cũ trỏ hợp đồng đang chạy, không trỏ waitlist.
- [x] Có đường chính và ngoại lệ: ghi được dòng hợp lệ; lần ghi thứ hai cùng đích bị từ chối; dòng `removed` không chiếm khóa; `closed` thiếu lý do bị từ chối.
- [x] Không có ca nào khóa hành vi hồ sơ gọi là lỗi. Ca `reset` xóa dòng chờ khóa hệ quả lời 7 đã chấp nhận, không khóa một lỗi. Ca không đòi câu tiếng Việt, vì câu đó chưa thuộc task.
- [x] `npm test` đã chạy trên cơ sở dữ liệu bài tập. Lần fail đã được sửa ở mã, không xóa ca.

**Quyết định:** chốt C4, gồm file `tests/waitlist-schema.test.js` và cờ chạy file test lần lượt. Không mở ca của task sau.
