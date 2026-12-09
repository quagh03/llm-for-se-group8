Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T30

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T30 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Tên file đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T30, AC-10.5, AC-10.6, `api.md` đoạn phép so hạn, SR11.

T30 chứng minh quá hạn được nhận trong request đang đụng đề xuất, rồi mời người kế khi còn đủ 30 phút. Từ chối trong hạn cũng sang người kế trong cùng request. Không có ca nào dùng việc nền. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T30 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-10, AC-10.5 | Request đụng đề xuất `open` đã qua `expires_at`: thành `expired`, dòng chờ còn, không xét lại đúng suất, người kế nếu lần gửi còn ít nhất 30 phút. Hạn mới từ lúc đề xuất mới. Đúng bằng `expires_at` vẫn `open`. | Gọi kích hoạt, hai GET, phản hồi, hoặc gỡ dòng đang giữ đề xuất. | AC-10.5. Task T30. Blueprint hàng AC-10.5. |
| US-10, AC-10.6 | Từ chối trong hạn, còn người phù hợp, còn ít nhất 30 phút: đề xuất mới cho người kế trong cùng request. | Route phản hồi. | AC-10.6. |

Không có ca `setInterval` hay tiến trình nền. Không có request thì chuỗi đứng không phải ca phải làm đề xuất kế xuất hiện. Căn cứ: task T30. SR11.

## Quy tắc phải chứng minh

WL-BR-19, WL-BR-24, WL-BR-02 trên lần gửi kế. SR04: không có ca nào kỳ vọng hai đề xuất kế khi hai request cùng thua update. Task không nói dựng ca đồng thời đó; ca đồng thời chấp nhận là T27. T30 không thêm ca ngoài AC-10.5 và AC-10.6.

## Giao diện

Không đụng. Căn cứ: task T30.

## Dịch vụ và hợp đồng

Kích hoạt, hai GET, phản hồi, và gỡ dòng đang giữ đề xuất. Không sửa các route. Căn cứ: task T30.

## Dữ liệu và trạng thái

Đọc đề xuất `expired` hoặc `declined`, dòng chờ còn, và đề xuất mới nếu lần gửi còn đủ 30 phút. Căn cứ: task T30.

## File mã cần đọc

`tests/api.test.js` mẫu runner. Các route T13, T14, T15, T16, không sửa.

## Quy ước và ràng buộc áp vào T30

Không thêm thư viện kiểm thử. Không thêm việc nền để làm ca xanh. Nguyên tắc II.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T13, T14, T15, T16.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-expiry.test.js`. Cùng runner `tests/api.test.js`. Không thêm thư viện. Không việc nền. Quá hạn dựng bằng cách ghi `expires_at` trong quá khứ qua `pool.query`, rồi gọi request đang đụng đề xuất. |
