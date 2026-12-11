Trạng thái: Đã chốt

# T01 — Thực hiện kiểm thử tích hợp

> **Bước:** D2 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người kiểm thử
> **Loại đã chọn:** tích hợp, trong `qa-context.md`
> **Lệnh:** `npm test`
> **Môi trường:** Node v26.13.1, PostgreSQL 16 trong `docker compose` của dự án, `DATABASE_URL=postgres://medbook:medbook@localhost:55432/medbook`
> **Mã ca:** `tests/waitlist-schema.test.js`, cùng 14 ca cũ trong `tests/api.test.js`

Ca tích hợp của schema được viết ở C4 và chạy lại ở bước này. Không có bộ ca thứ hai. Mỗi ca dùng dữ liệu mẫu sau `seed({ reset: true })`, trừ ca migrate-lại và ca seed-không-reset, vốn tự ghi thêm một dòng rồi mới gọi lại `migrate()` hoặc `seed()`.

## Danh sách ca

| Ca | Mục tiêu | Căn cứ | Dữ liệu ban đầu | Kỳ vọng | Kết quả |
| --- | --- | --- | --- | --- | --- |
| 14 ca `tests/api.test.js` | Hợp đồng đang chạy không vỡ | Nguyên tắc I | Seed reset, như file test cũ | 14 pass | Pass |
| Năm chỉ mục còn đúng tên | Bốn chỉ mục mới và chỉ mục lịch cũ được tạo | T01; HT-BR-07, HT-BR-08 | Sau migrate | Đủ năm tên | Pass |
| Migrate lần hai | Không ghi đè dòng đã có | Mục tiêu T01 | Một dòng chờ, rồi `migrate()` | Cùng `id`, cùng `recorded_at` | Pass |
| Seed không reset | Seed không ghi và không xóa waitlist | Lời 7 | Ba bảng trống, rồi một dòng, rồi `seed()` | Dòng còn; offer và message vẫn trống | Pass |
| Reset khi đã có dòng chờ | Truncate cascade không gãy | Lời 7 | Một dòng chờ, rồi `seed({ reset: true })` | Hết dòng chờ | Pass |
| Mức null và mức `later` | Thiếu mức và mức lạ vẫn lưu | AC-10.18, AC-10.12 | Bệnh nhân 1 bác sĩ 1; bệnh nhân 2 bác sĩ 1 mức `later` | `active`; null; `later` | Pass |
| Ba đích khác nhau | Một bệnh nhân được chờ nhiều đích | WL-BR-04 | Bác sĩ 1, bác sĩ 2, chuyên khoa 3 | Ba dòng `active` | Pass |
| Cả hai đích, hoặc không đích | CHECK đúng một đích | Lời 3; WL-BR-04, WL-BR-06 | Bệnh nhân 1 | Cả hai lần từ chối, không còn dòng | Pass |
| Trùng bác sĩ đang `active` | Chỉ mục bác sĩ | AC-01.5, AC-06.4 | Hai lần ghi cùng bệnh nhân 1, bác sĩ 1 | Lần hai từ chối; dòng đầu giữ `recorded_at` | Pass |
| Bác sĩ sau khi `removed` | Dòng gỡ không chiếm khóa | AC-01.3 | Đổi dòng đầu sang `removed` | Dòng mới được tạo | Pass |
| Trùng chuyên khoa đang `active` | Chỉ mục chuyên khoa | AC-01.5 | Hai lần cùng chuyên khoa 2 | Lần hai từ chối; `recorded_at` đầu giữ nguyên | Pass |
| Chuyên khoa sau khi `removed` | Dòng gỡ không chiếm khóa | AC-01.3 | Đổi sang `removed` rồi ghi lại | Dòng mới được tạo | Pass |
| Hai offer `open` một bệnh nhân | Một đề xuất chưa kết thúc | AC-10.15, WL-BR-15 | Suất 1 và suất 3, cùng bệnh nhân 1 | Lần hai từ chối | Pass |
| Hai offer `open` một suất | Không nới chỉ mục suất | AC-10.1; lời câu 6 | Hai bệnh nhân, suất 1 | Lần hai từ chối | Pass |
| Offer không còn `open` | Phần dòng chỉ chặn `open` | Định nghĩa chỉ mục | Offer đầu chuyển `declined` | Offer mới trên cùng suất được tạo | Pass |
| `closed_reason` | Lý do rỗng hoặc sai khi `closed`; lý do khi chưa `closed`; mã dài nhất hợp lệ | Lời 5 | Một dòng chờ của bệnh nhân 1 | Ba lần từ chối; `slot_not_for_offer` được lưu | Pass |
| `type` lạ | Chỉ `in_person` hoặc `online` | CHECK `type` | `phone` | Từ chối | Pass |
| `status` dòng chờ lạ | Chỉ `active` hoặc `removed` | CHECK trạng thái | `waiting` | Từ chối | Pass |
| Tin `past_start` và `not_delivered` | Tập `kind` đã cộng `past_start`; cột trạng thái tin | Lời câu 3; lời câu 5; WL-BR-36 | Suất 1, lịch 1 | `past_start` mặc định `recorded`; `not_delivered` lưu được; `sms` từ chối | Pass |
| Bốn ca song song | Mỗi chỉ mục, hai `insert` cùng lúc | Nguyên tắc V; AC-01.5; AC-10.15; AC-10.1 | Cặp khóa trùng nhau | Đúng một lần thành, một dòng thắng | Pass |

## Lỗi hoặc hành vi lạ

Lần chạy được ghi trong báo cáo này không có ca fail. 36 pass, 0 fail, khoảng 1271 ms. `npm run lint` thoát mã 0.

Trong C4, trước bản SQL cuối, ca `closed_reason` từng fail: đề xuất `closed` với lý do null vẫn được ghi, vì CHECK của PostgreSQL coi biểu thức NULL là đạt. Mã đã thêm `closed_reason is not null`. Ba bảng trên volume bài tập được tạo lại từ định nghĩa đó rồi chạy lại. Lần chạy này không còn thấy hành vi đó.

## Tiêu chí đã xác minh

Các mục trong bảng trên. Thêm WL-BR-18 ở chỗ một đề xuất hợp lệ lưu được ảnh chụp lấy từ suất mẫu và có `status` mặc định `open`.

## Nội dung chưa kiểm

Câu HTTP, câu tiếng Việt, giao diện, phép chọn người, xóa bệnh nhân khi còn dòng chờ (`NO ACTION` chỉ được thấy bằng cách đọc DDL, chưa chạy `delete`). Không kiểm từng mã `kind` và từng mã `closed_reason`; đã kiểm `past_start`, `slot_not_for_offer`, và một mã không có trong danh sách.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Mỗi ca trỏ một tiêu chí hoặc một quy tắc của phần T01 đã bàn giao.
- [x] Lệnh đã được chạy trên cơ sở dữ liệu bài tập. Kết quả trên đây là lần chạy đó, không phải lời kể lại chưa chạy.
- [x] Không có fail trong lần chạy này. Lỗ đã thấy ở C4 đã được sửa trước lần chạy được báo cáo, và được ghi là việc đã xảy ra, không bị giấu.

**Quyết định:** chốt D2. Chưa kết luận sẵn sàng phát hành.
