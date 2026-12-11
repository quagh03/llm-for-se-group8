Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T27

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T27 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Tên file đã có lời ở cuối file. Câu deadlock lấy T08. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T27, `api.md` respond, AC-04, Người quyết câu 6, SR01.

T27 chứng minh chấp nhận trong hạn tạo một lịch `booked`, đúng hình thức, slot `booked`, gỡ đúng dòng, và các lối từ chối không tạo lịch thứ hai. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T27 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-04, AC-04.1 | Chấp nhận trong hạn: một lịch `booked`, `type` đúng đề xuất, slot `booked`, đúng dòng `removed`, dòng đích khác còn, một tin bệnh nhân và một tin nhân viên. | POST respond `choice` «chấp nhận». GET `my-waitlist` để thấy tin. | AC-04.1. Task T27. |
| AC-04.2 | Đúng `expiresAt`: vẫn chấp nhận, hình thức online nếu đề xuất là `online`. | Cùng route. | AC-04.2. |
| AC-04.3 | Đã `expired` trước request: 409 «Đã hết hạn», không lịch, đề xuất người sau giữ nguyên nếu còn trong hạn. | Đọc lịch và đề xuất. | AC-04.3. |
| AC-04.4 | `not_on_list`, `overlap`, `slot_not_for_offer`: 409 «Không nhận chấp nhận», không lịch. Mời người kế chỉ khi slot còn `available` và còn ít nhất 30 phút. | Đọc `closedReason`. | `api.md`. |
| AC-04.5 | Theo câu 6: hai lời chấp nhận cùng một đề xuất `open`. Và một lời chấp nhận chạy cùng HT-API-12 trên slot còn `available`. Không dựng hai đề xuất `open` trên một slot. Không khoanh bằng số giây. | Ca đồng thời với chỉ mục `one_active_appointment_per_slot`. | Task T27. Người quyết câu 6. SR01. |
| AC-04.6 | `choice` thiếu hoặc lạ: 400 «Phản hồi không hợp lệ», đề xuất vẫn `open`, không lịch. | Không suy ra. | AC-04.6. |
| AC-04.7 | `not_valid`, 409 «Không còn hiệu lực», không mời khi slot không còn trống. | Đọc đề xuất. | AC-04.7. |
| AC-04.8 | `already_on_slot`, không lịch thứ hai, lịch đang có giữ nguyên, không mời. | Đọc lịch và đề xuất. | AC-04.8. |
| AC-04.9 | Nhân viên gọi respond: 403. Chưa đăng nhập: 401. Đề xuất không đổi, không lịch. | Hai cửa. | Task T27. `api.md`. |

## Quy tắc phải chứng minh

| Thông tin | Liên quan tới T27 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-20, WL-BR-35, HT-BR-07 | Một lịch đang hoạt động. Người ghi trước có lịch. Cửa thua chỉ mục trả «Suất đã có người nhận» và, khi slot đã có lịch, đề xuất `closed` với `not_valid`, không mời người kế. | Đọc lịch, slot, đề xuất. | Người quyết câu 6. |
| WL-BR-18 | Hình thức trên lịch bằng hình thức đề xuất, không bị đổi lúc nhận. | Đọc `type`. | AC-04.1. |
| Nguyên tắc I | HT-API-12 giữ nguyên. 14 ca cũ xanh, gồm ca đặt đồng thời đang có. | Không sửa `bookAppointment` và không sửa `api.test.js`. | Nguyên tắc I. |
| Nguyên tắc VIII | Hai request cùng lúc, không khoanh bằng số giây. | Ca AC-04.5. | Task-plan đoạn mở. WL-BR-35. |

## Giao diện

Không đụng. Căn cứ: task T27.

## Dịch vụ và hợp đồng

`POST /api/waitlist-offers/:id/respond` và `GET /api/my-waitlist`. HT-API-12 chỉ trong ca cùng lúc của câu 6, không sửa route đặt. Căn cứ: task T27.

## Dữ liệu và trạng thái

Đọc lịch, slot, dòng chờ, đề xuất. Căn cứ: task T27.

## File mã cần đọc

`tests/api.test.js`, đặc biệt ca «concurrent booking of the same slot produces exactly one success», để không đổi ca đó. Route respond của T16, không sửa.

## Quy ước và ràng buộc áp vào T27

Không thêm thư viện kiểm thử. Không dựng hai đề xuất `open` trên một slot vì chỉ mục `one_open_offer_per_slot` từ chối. Căn cứ: task T27. SR mục 2.1.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T14 và T16.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-accept.test.js`. Cùng runner `tests/api.test.js`. Ca đồng thời gọi hai request cùng lúc, không khoanh bằng số giây, cùng kiểu ca đang có trong `tests/api.test.js`. |

Câu deadlock đã chốt ở T08: 409 «Thao tác xung đột, hãy thử lại». T27 không dựng ca chỉ để gây deadlock, vì AC-04 không đòi ca đó. Nếu một request trong ca AC-04.5 nhận 409, câu kỳ vọng là câu hợp đồng của nhánh đó («Đề xuất đã kết thúc» hoặc «Suất đã có người nhận»), không phải câu PostgreSQL. Câu deadlock chỉ dùng khi test chủ động nhận `40P01`. Không thêm ca đó vào T27.
