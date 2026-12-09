Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T28

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T28 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Tên file đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T28, `api.md` nhánh từ chối, AC-05, RV08 trong `impact-analysis.md`.

T28 chứng minh từ chối trong hạn giữ dòng chờ, không tạo lịch, và người kế chỉ được mời khi lần gửi còn ít nhất 30 phút. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T28 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-05, AC-05.1 | Từ chối trong hạn: `declined`, dòng `active`, không lịch, không cần lý do, không mời lại đúng suất. Người kế khi còn đủ 30 phút. | Respond «từ chối» và GET của người kế. | AC-05.1. Task T28. |
| AC-05.2 | Đúng `expiresAt` vẫn là từ chối, không thành `expired`. | Cùng route. | AC-05.2. |
| AC-05.3 | Không còn `open`: 409 «Đề xuất đã kết thúc». Suất không đổi. Không đụng người đang xét. | Đọc đề xuất và lịch. | AC-05.3. |
| AC-05.4 | Vẫn `declined` khi không còn trong danh sách, trùng giờ, hoặc suất không còn dành cho đề xuất. Không lịch. Slot còn `available` và còn ít nhất 30 phút thì có đề xuất kế. Slot không còn thì không có. | Đọc đề xuất kế nếu có. | AC-05.4. `api.md`. |

Mốc 30 phút theo RV08 dù Then cũ của AC-05.1 chưa được viết lại. Ca lấy RV08 và task T28, không viết lại tiêu chí. Căn cứ: task T28. Impact-analysis đoạn RV08.

Response người từ chối không kèm đề xuất người kế. Căn cứ: `api.md`.

## Quy tắc phải chứng minh

WL-BR-23, WL-BR-02 trên lần gửi kế, WL-BR-31 phần bấm từ chối. Nguyên tắc I: 14 ca cũ xanh. Không sửa luật từ chối.

## Giao diện

Không đụng. Căn cứ: task T28.

## Dịch vụ và hợp đồng

Route phản hồi và GET của người kế. GET nhân viên thấy người kế là hợp đồng, task nói «GET của người kế». Căn cứ: task T28. `api.md`: người kế thấy đề xuất ở `GET /api/my-waitlist`.

## Dữ liệu và trạng thái

Đọc đề xuất `declined` và đề xuất kế nếu có. Lịch đang có không đổi. Căn cứ: task T28.

## File mã cần đọc

`tests/api.test.js` mẫu runner. Route T16 và GET T14, không sửa.

## Quy ước và ràng buộc áp vào T28

Không thêm thư viện kiểm thử. Không có ca việc nền. Câu kind lấy T05 đã chốt khi ca đọc tin.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T14 và T16.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-decline.test.js`. Cùng runner `tests/api.test.js`. Không thêm thư viện. Không trình duyệt. |
