Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T24

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T24 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Hai mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T24 và đoạn mở nhóm kiểm thử, AC-08, `api.md` priority và activations.

T24 chứng minh mức Khẩn được lưu và đứng trước Ưu tiên cùng Thường ở đề xuất đầu sau hủy. Đổi Khẩn xuống Thường thì lần chọn sau không còn coi dòng đó là Khẩn. Bệnh nhân không tự đặt Khẩn. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T24 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-08, AC-08.1 | Gán Khẩn, rồi hủy lịch đang hiệu lực trên suất khớp. Đề xuất đầu thuộc dòng Khẩn, trước Ưu tiên và Thường. | POST priority, rồi đi qua nút hủy của T19. Đọc bệnh nhân trên đề xuất `open`. | AC-08.1. Task T24. |
| AC-08.2 | Đổi Khẩn xuống Thường. Lần chọn sau không xét dòng đó như Khẩn. Đề xuất đầu thuộc dòng Ưu tiên còn lại, theo RV09. | Đọc `priority` và người trên đề xuất. | AC-08.2. Impact-analysis RV09. |
| AC-08.3 | Bệnh nhân gọi priority: 403. Mức không thành Khẩn và không thành Ưu tiên. | POST với header bệnh nhân. | AC-08.3. `api.md`. |

## Quy tắc phải chứng minh

| Thông tin | Liên quan tới T24 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-09, WL-BR-13 | Ba mức trên dòng. Khẩn trước Ưu tiên trước Thường khi cùng khớp đích. | Đọc người được mời. | AC-08.1, AC-08.2. |
| Nguyên tắc I | 14 ca cũ xanh. HT-API-16 giữ body hủy. | Không sửa `api.test.js` và không sửa route hủy. | Task-plan đoạn mở. |
| Nguyên tắc VIII | Ca chứng minh tiêu chí, không mô tả lại code. | Ca mới. | Nguyên tắc VIII. |

## Giao diện

Đi qua nút hủy của T19 để mở lượt mời. Không sửa hai hàm hủy trong ca này. Căn cứ: task T24, cột Giao diện.

## Dịch vụ và hợp đồng

`POST /api/waitlist-entries/:id/priority`, rồi hủy và kích hoạt. Không sửa hàm gán mức. Căn cứ: task T24.

## Dữ liệu và trạng thái

Đọc `priority` trên dòng và `patientId` trên đề xuất `open`. Căn cứ: task T24, cột Dữ liệu.

## File mã cần đọc

`tests/api.test.js` mẫu HTTP. Hai hàm `cancelAppointment` của T19 để biết lời gọi sau hủy thành công. Route priority của T12, không sửa.

## Quy ước và ràng buộc áp vào T24

Không thêm thư viện kiểm thử. Đoạn mở nhóm kiểm thử nói ca gọi HTTP và đọc kết quả nhìn được. Task nói đi qua nút hủy.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T12 và T19.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-priority.test.js`. Cùng runner `tests/api.test.js`. Không sửa `package.json`. |
| 2 | «Đi qua nút hủy» là gọi HTTP đúng thứ tự T19: `POST /api/appointments/:id/cancel`, khi 200 thì `POST /api/waitlist/activations` với `appointmentId`. Không trình duyệt, không jsdom, không thư viện mới. Đọc `patient.js` và `staff.js` bằng `fs.readFileSync` chỉ để thấy lời gọi activations đứng sau toast «Đã hủy lịch hẹn». Kỳ vọng mức và người được mời lấy từ GET và từ dòng đề xuất. |
