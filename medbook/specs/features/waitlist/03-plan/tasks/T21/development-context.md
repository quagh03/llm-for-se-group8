Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T21

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T21 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Tên file đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T21, `api.md` mục ghi dòng, AC-06.

T21 chứng minh nhân viên ghi giúp một đích, mức lưu `normal`, và các lối từ chối của hợp đồng ghi. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T21 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-06, AC-06.1 | Ghi giúp một bác sĩ. Dòng của đúng `patientId`. | POST với `patientId` và `doctorId`. | AC-06.1. |
| AC-06.2 | Ghi giúp một chuyên khoa, không ghi bác sĩ trên cùng dòng. | POST với `specializationId`. | AC-06.2. |
| AC-06.3 | Thiếu bệnh nhân, thiếu đích, cả hai đích, hoặc đích không có thật: không tạo dòng, đúng câu 400 hoặc 404. | Các lời từ chối. | AC-06.3. `api.md`. |
| AC-06.4 | Trùng đích còn `active`: 409, `recordedAt` cũ không đổi. | Đọc mốc. | AC-06.4. |
| AC-06.5 | Người không phải nhân viên và không phải chính bệnh nhân đó, hoặc chưa đăng nhập: không tạo dòng. 403 hoặc 401 đúng cửa. | Gọi với header bệnh nhân khác và không header. | AC-06.5. `api.md`. |

Có gửi mức thì vẫn lưu `normal`. Không gửi mức thì lưu `normal`. Căn cứ: `api.md`. Task T21.

## Quy tắc phải chứng minh

| Thông tin | Liên quan tới T21 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-06, WL-BR-09, RV10 | Ghi giúp không đưa Khẩn hay Ưu tiên lúc ghi. Mức trên dòng, không trên `patients`. | Đọc `priority`. | WL-BR-09. Impact-analysis RV10. |
| WL-BR-07 | Lần ghi trùng bị từ chối, mốc không đổi. | Đọc `recorded_at`. | AC-06.4. |
| Nguyên tắc I, VIII | 14 ca cũ xanh. Ca này gọi HTTP, không sửa sản phẩm. | Không sửa `api.test.js`. | Task-plan đoạn mở. |

## Giao diện

Không đụng. Căn cứ: task T21.

## Dịch vụ và hợp đồng

Gọi `POST /api/waitlist-entries` với `patientId`. Không sửa route. Căn cứ: task T21.

## Dữ liệu và trạng thái

Đọc `priority` và `recorded_at` của dòng đã ghi. Không thêm cột `patients`. Căn cứ: task T21, cột Dữ liệu.

## File mã cần đọc

`tests/api.test.js` để dùng cùng runner `node:test`. `src/routes/waitlist.routes.js` là cửa T11, không sửa. `package.json` script `test` đã gồm `tests/*.test.js`.

## Quy ước và ràng buộc áp vào T21

Không thêm thư viện kiểm thử. Không khoanh ca đồng thời của T20 vào task này: T21 không nêu hai request cùng lúc.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T11.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-staff-entry.test.js`. Cùng runner `tests/api.test.js`. Không thêm thư viện. Không trình duyệt. |
