Trạng thái: Đã chốt

# T01 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T01 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** `development-context.md` đã chốt. Không còn mục `Cần xác nhận`.

## Tóm tắt trước khi viết

Đổi `src/db/migrate.js`: thêm `waitlist_entries`, `waitlist_offers`, `waitlist_messages` và bốn chỉ mục duy nhất một phần, bằng `create … if not exists`, đặt sau `one_active_appointment_per_slot`. Bảng cũ, chỉ mục lịch, `seed.js`, `server.js` và 16 endpoint giữ nguyên.

Quy tắc được thực thi ở chỗ lưu: đúng một đích trên dòng chờ; một dòng `active` cho một bệnh nhân và một đích; một đề xuất `open` cho một bệnh nhân; một đề xuất `open` cho một suất; `priority` không CHECK ba giá trị và được phép null; `kind` gồm `past_start`; `closed_reason` rỗng khi chưa `closed` và là một trong sáu mã khi `closed`; tin mặc định `recorded`.

Không còn giả định mở. Bảy lời ở mục Người chốt của development-context là căn cứ cột, CHECK, khóa ngoại và việc không sửa `seed.js`.

## Task đã làm

Đã thêm ba bảng và bốn chỉ mục vào chuỗi SQL của `migrate()`. Chạy lại migrate không lỗi và không xóa dòng đã ghi. `seed.js` không có câu ghi vào ba bảng.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `src/db/migrate.js` | Thêm ba `create table if not exists` và bốn `create unique index if not exists`. Không sửa bảng và chỉ mục cũ. |

`src/db/seed.js`, `server.js`, `tests/api.test.js`, route, service và giao diện không đổi ở bước này. File test schema và cờ `--test-concurrency=1` thuộc C4, không thuộc diff của bước viết mã.

## Quy tắc đã thực thi

| Căn cứ | Chỗ trong mã |
| --- | --- |
| WL-BR-04, WL-BR-06, lời 3 | CHECK đúng một trong `doctor_id` và `specialization_id` |
| WL-BR-09, AC-10.12, AC-10.18 | `priority varchar(20)` nullable, không CHECK, không mặc định |
| AC-01.5, AC-06.4, AC-01.3, nguyên tắc V | `one_active_waitlist_entry_per_patient_doctor`, `one_active_waitlist_entry_per_patient_specialization`, phần dòng `status = 'active'` |
| AC-10.15, WL-BR-15 | `one_open_offer_per_patient` trên `status = 'open'` |
| AC-10.1, lời câu 6 | `one_open_offer_per_slot` trên `status = 'open'`, không nới |
| WL-BR-18 | Cột ảnh chụp trên `waitlist_offers`, gồm `expires_at` và `type` |
| WL-BR-36, lời câu 5 | `waitlist_messages`, `audience` patient hoặc staff, `status` mặc định `recorded`, nhận `not_delivered` |
| Lời câu 3 | `kind` gồm `past_start` |
| Lời 4, lời 5, lời 6 | Khóa ngoại `integer references …(id)`, không `on delete`, không `on update`; CHECK trạng thái, loại hình, sáu `closed_reason` |
| Nguyên tắc I, IV, II | SQL thuần trong file migrate sẵn có; không thư viện mới; không đổi hợp đồng đang chạy |
| Lời 7 | Không sửa `seed.js` |

## Chỗ đã sửa trước khi chốt

Công thức CHECK chép nguyên từ development-context không chặn đề xuất `closed` thiếu lý do trên PostgreSQL. `closed_reason in (...)` ra NULL khi lý do là null; `false or null` vẫn là NULL; CHECK của PostgreSQL coi NULL là đạt. Quy tắc chữ đã chốt nói khi `closed` thì lý do phải là một trong sáu mã. Biểu thức trong mã thêm `closed_reason is not null` để vế đó ra false. Không thêm mã lý do. Ca kiểm ở C4 bắt được lỗ này trước khi file được chốt; lần chạy sau thì dòng `closed` thiếu lý do bị từ chối.

Vì `create table if not exists` không sửa bảng đã tạo, cơ sở dữ liệu bài tập vừa dựng trong phiên này đã được xóa ba bảng rồi migrate lại, để định nghĩa cuối được tạo từ đầu. Không có lệnh `drop` trong `migrate.js`.

## Giả định

Không có giả định mới. Không còn `Cần xác nhận`.

## Việc của task chưa làm

Không còn việc trong phạm vi T01. Chưa làm, vì không thuộc task: repository, service, route, giao diện, câu lỗi tiếng Việt khi vi phạm chỉ mục, và mọi story ngoài việc tạo chỗ lưu.

## Duyệt

Người phân tích, 2026-12-09, theo yêu cầu duyệt hộ trong phiên này.

- [x] Diff sản phẩm của bước này chỉ là `src/db/migrate.js`. Đối chiếu `git diff --stat`.
- [x] Quy tắc và tiêu chí của task có chỗ đứng trong DDL. Bốn chỉ mục đúng tên và đúng phần dòng. `priority` không có CHECK ba giá trị.
- [x] Không có hợp đồng HTTP mới, không có quy tắc nghiệp vụ mới. `is not null` trên `closed_reason` là cách để quy tắc đã chốt thành hiện thực trên PostgreSQL, không phải mã mới.
- [x] Đã đọc chỗ đụng luồng đang chạy: chỉ mục `one_active_appointment_per_slot` giữ nguyên; `seed({ reset: true })` vẫn truncate được khi đã có dòng chờ, vì khóa ngoại và `cascade` sẵn có. 14 test cũ xanh trước khi thêm file test schema.

**Quyết định:** chốt C3.
