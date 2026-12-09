Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T09

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T09 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Câu `set` lấy `updateOfferIfOpen` của T02. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T09, `api.md` nhánh từ chối, `blueprint.md` hàng `open` sang `declined` và hàng AC-10.6, `business-rules.md` WL-BR-23, WL-BR-31, WL-BR-36.

T09 thêm luật từ chối trong `waitlistService`. Bệnh nhân của đề xuất từ chối khi còn trong hạn, kể cả đúng `expires_at`. Route là nhánh từ chối của T16.

## Story và tiêu chí

| Thông tin | Liên quan tới T09 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-05, AC-05.1 | Trong hạn, còn dòng đúng đích: đề xuất `declined`, dòng chờ vẫn `active`, không tạo lịch, không cần lý do. Người đó không được xét lại đúng slot. Người kế được mời khi còn người phù hợp và lần gửi còn ít nhất 30 phút. Dưới 30 phút thì không gửi. Một tin bệnh nhân: đã kết thúc, kết cục đã từ chối. Một tin nhân viên: đã sang ai, khi có người kế. Không tin bác sĩ. | Thực thi. Gọi T05 và T06 trong cùng request. | AC-05.1. Task T09. WL-BR-23. |
| US-05, AC-05.2 | Đúng bằng `expires_at` vẫn là từ chối, không thành quá hạn. | Không đưa vào AC-10.5. | AC-05.2. |
| US-05, AC-05.3 | Không còn `open`: 409 «Đề xuất đã kết thúc». Đề xuất không đổi. Suất không đổi. Không đụng người đang được xét. | Không gọi phép chọn. | AC-05.3. `api.md`. |
| US-05, AC-05.4 | Lúc từ chối mà không còn trong danh sách, đã trùng giờ, hoặc suất không còn dành cho đề xuất: vẫn 200, đề xuất `declined`, không tạo lịch, lịch đang có không đổi. Slot còn `available` và còn ít nhất 30 phút thì mời người kế. Slot không còn `available` thì không mời. | Vẫn là từ chối, không đổi thành `closed`. | AC-05.4. WL-BR-31. `api.md` đoạn cuối mục respond. |
| US-10, AC-10.6 | Từ chối trong hạn, còn người phù hợp, lần gửi kế còn ít nhất 30 phút: người kế nhận đề xuất mới, hạn 15 phút từ lúc đề xuất mới. | Cùng request với từ chối. | AC-10.6. Blueprint hàng AC-10.6. |

Response của người từ chối chỉ có đề xuất `declined` của chính họ, không kèm đề xuất của người kế. Người kế thấy đề xuất ở GET của mình. Nhân viên thấy người đó ở GET nhân viên. Không gửi được người kế thì nhân viên có tin của nhánh không gửi, và response người từ chối vẫn chỉ đề xuất của họ. Căn cứ: task T09. `api.md` dữ liệu ra từ chối.

Qua `expires_at` trong request này khi đề xuất còn `open`: thành `expired`, phép chọn theo AC-10.5, lựa chọn không thành từ chối, 409 «Đề xuất đã kết thúc». Căn cứ: `api.md`.

Mốc 30 phút của lần mời kế theo RV08 dù Then của AC-05.1 chưa được viết lại. T09 lấy task và RV08. Căn cứ: task T09. Impact-analysis đoạn RV08. Task T28 nhắc cùng chỗ này cho ca kiểm.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T09 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-23 | `declined`. Dòng chờ còn. Không xét lại đúng slot. Không cần lý do. Từ chối khi không còn `open` thì không đổi đề xuất, không đổi slot, không đụng người đang xét. | Thực thi. | WL-BR-23. |
| WL-BR-22 | Chỉ hai lựa chọn. Thiếu hoặc lạ không thành từ chối. Cửa không suy ra là T16. | Không suy ra từ chối. | WL-BR-22. Task T16. |
| WL-BR-36 | Tin bệnh nhân một việc, tin nhân viên một việc khi có người kế. Hết người thì tin nhân viên của T05, không tin bệnh nhân của kind US-11. | Ghi đúng vai. | WL-BR-36. AC-11.1, AC-11.2 nằm ở phép chọn. |
| SR04 | Update không trả dòng thì không đề xuất kế, không lịch, không tin của lượt đó. | Dừng. | SR04. |
| WL-BR-02 | Lần gửi kế dưới 30 phút, quá giờ bắt đầu, hoặc ngày trong quá khứ thì không gửi, theo phép chọn. | Gọi T05, không gửi khi T05 không gửi. | WL-BR-02. Task T09. |

## Giao diện

Không có thành phần giao diện. Căn cứ: task T09, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T09 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlistService` | Dùng T05 và T06. Không gọi `appointmentService`. | Thêm luật từ chối. | Task T09. |
| Nhánh từ chối của respond | 200 và `data.offer.status` là `declined` khi từ chối thành. Không có lịch mới trong response. | Hàm trả đề xuất của người gọi. | `api.md`. |
| Kiểm chủ | Người không phải bệnh nhân của đề xuất, kể cả nhân viên: 403, đề xuất không đổi. Cùng cửa AC-04.9. | Kiểm trong service. | `api.md` hàng 403. SR09. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T09 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlist_offers` | `open` sang `declined` khi từ chối trong hạn. Có thể sang `expired` khi request này thấy quá hạn. Có thể ghi đề xuất kế. | Cập nhật có điều kiện từ `open`. | Task T09. Blueprint hàng từ chối. |
| `waitlist_entries` | Dòng của người từ chối vẫn `active`. | Không gỡ. | AC-05.1. |
| `appointments`, `slots` | Lịch đang có không đổi. Không tạo lịch. Không đổi `slots.status` vì lần từ chối. | Không đổi. | Task T09, cột Dữ liệu. AC-05.3, AC-05.4. |
| Tin | Tin kết cục từ chối và tin của phép chọn nếu có. `recorded`. | Ghi. | WL-BR-36. Người quyết câu 5. |

## File mã cần đọc

| File | Liên quan tới T09 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/waitlistService.js` | Luật từ chối cạnh luật chấp nhận. | Đổi. | Task T09. |
| Hàm T05 và T06 | Gọi, không sửa thứ tự khóa. | Gọi. | Task T09. |
| Ngữ cảnh T02 | `updateOfferIfOpen` sang `declined`, `closed_reason` null. | Gọi. | Ngữ cảnh T02 mục Người chốt. |

## Quy ước và ràng buộc áp vào T09

| Thông tin | Liên quan tới T09 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III, V | Cùng giao dịch với phép chọn người kế. Không tách người kế sang giao dịch thứ hai. | Một giao dịch. | Security-review đoạn sau SR07: tách giao dịch sẽ để `declined` mà không có người kế. Blueprint cấm tách đó. |
| Nguyên tắc I, II, VIII | Không đổi endpoint cũ, không việc nền, không test. Ca từ chối là T28. | Giữ. | Task-plan. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T09: T05 và T06. T16 gọi hàm này.

Rủi ro đã có: request thua câu update vẫn mời người kế thì đụng một đề xuất `open` trên một slot. T09 dừng khi không có dòng trả về. Căn cứ: SR04.

## Người chốt

Dấu của người dùng, 2026-12-09. Không có câu lỗi mới.

`set` là `updateOfferIfOpen(client, id, 'declined', null)`. Không trả dòng thì không gọi phép chọn, không ghi tin của lượt đó. Có dòng thì ghi tin `declined` rồi gọi phép chọn trong cùng giao dịch khi lần gửi còn đủ 30 phút.
