Trạng thái: Đã chốt

# Kiểm thử phần đã bàn giao — T01

> **Bước:** D1 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người dẫn kiểm thử. Chưa viết ca ở bước này.
> **Nguồn:** handoff T01 đã chốt với PASS; `coding-log.md`; `unit-test-report.md`; `api.md` chỉ để thấy T01 không thêm hợp đồng.

Phạm vi là schema của T01. US-12 … US-16 và task T02 … T34 không nằm trong vòng này.

## Phần chức năng sẽ kiểm

Chỗ lưu của vòng US-01 … US-11: ba bảng, bốn chỉ mục duy nhất một phần, CHECK và mặc định đã chốt, migrate chạy lại, seed không ghi vào ba bảng. Không kiểm ghi dòng qua HTTP, chọn người, xem, trả lời, hay giao diện. Những việc đó chưa bàn giao.

## Thành phần cần kiểm

| Thành phần | Vì sao |
| --- | --- |
| `src/db/migrate.js` | Nơi ba bảng và bốn chỉ mục được tạo |
| PostgreSQL 16 của bài tập | Nơi ràng buộc thực sự từ chối hoặc nhận dòng |
| `src/db/seed.js` | Không được sửa, nhưng `reset: true` và `seed()` không reset đụng ba bảng qua khóa ngoại và qua việc không có câu `insert` |
| 16 endpoint đang chạy | Chỉ để thấy chúng không đổi. Không có hợp đồng waitlist để kiểm |

## Quy tắc và tiêu chí cần xác minh

WL-BR-04, WL-BR-06, WL-BR-09, WL-BR-15, WL-BR-18, WL-BR-36. AC-01.3, AC-01.5, AC-06.4, AC-10.1 ở phần một đề xuất `open` trên một suất, AC-10.12, AC-10.15, AC-10.18. Bốn chỉ mục. `past_start`. Sáu mã `closed_reason`. Nguyên tắc I: 14 test cũ vẫn xanh. Nguyên tắc V: hai lần ghi cùng lúc vào mỗi chỉ mục, một lần thành.

Không xác minh câu tiếng Việt, mã HTTP, hay quyền gọi. Handoff ghi đó là việc của task sau, và hiện không có đường ghi qua ứng dụng.

## Luồng và chỗ nối

Không có luồng HTTP mới. Chỗ nối với hệ thống đang chạy là `migrate()` trong lúc khởi động và trong test, rồi `seed()`. Chỉ mục lịch cũ phải còn. `truncate … cascade` đang có phải vẫn chạy được khi đã có dòng chờ.

## Rủi ro cần ưu tiên

1. Hai dòng `active` cùng bệnh nhân cùng đích, kể cả hai lần ghi song song.
2. Hai đề xuất `open` cùng bệnh nhân, hoặc cùng suất, kể cả song song.
3. Đề xuất `closed` không có lý do, hoặc có mã không nằm trong sáu mã.
4. Migrate lần hai xóa hoặc đổi `recorded_at` của dòng đã có.
5. `seed()` không reset ghi vào ba bảng, hoặc `reset: true` gãy vì khóa ngoại mới.

## Loại kiểm thử

| Loại | Nhận xét | Người chọn loại kiểm thử |
| --- | --- | --- |
| Hợp đồng | T01 không thêm hợp đồng. 14 test cũ đã phủ hợp đồng đang chạy; chúng đi cùng lệnh test như hồi quy, không phải bộ ca mới. | |
| Tích hợp | Phần bàn giao chỉ quan sát được bằng cách ghi và đọc PostgreSQL thật, qua `migrate` và `seed` của dự án. | Tích hợp |
| Đầu cuối | Không có giao diện nào đổi. | |

## Chỗ không đủ căn cứ

Không có. Handoff đã PASS và đã chốt. Không còn `Cần xác nhận` trong development-context của T01.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Phạm vi khớp T01 đã PASS. Không thêm story chưa bàn giao.
- [x] Tiêu chí và quy tắc của phần schema có trong danh sách cần xác minh. Tiêu chí HTTP của các story không được kéo vào, vì chưa có chỗ thực thi để quan sát.
- [x] Đã chọn loại kiểm thử trước khi sang D2.

**Quyết định:** chỉ tích hợp. Không chọn hợp đồng mới. Không chọn đầu cuối.
