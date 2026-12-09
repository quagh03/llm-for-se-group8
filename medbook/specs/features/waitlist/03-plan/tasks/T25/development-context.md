Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T25

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T25 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Ba mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T25, `api.md` GET `my-waitlist`, AC-03, Người quyết câu 4 và câu 5.

T25 chứng minh bệnh nhân thấy dòng, đề xuất, hạn và kết cục của mình, và không thấy phần của người khác. Không sửa service. Không có request sản phẩm nào ghi `not_delivered`.

## Story và tiêu chí

| Thông tin | Liên quan tới T25 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-03, AC-03.1 | Thấy đích đang chờ, đề xuất đang mở, hạn. Không thấy của người khác. | GET của bệnh nhân. | AC-03.1. |
| AC-03.2 | Cài sẵn tin `not_delivered` trên bản ghi. Bệnh nhân vẫn thấy đề xuất và hạn đã ghi. Không có tin lỗi. Vùng xem không thêm tin lỗi. Hạn không đổi. | Ca này ghi thẳng một dòng tin để dựng Given. Các ca khác chỉ đọc qua HTTP. | Task T25. Người quyết câu 5. SR14. |
| AC-03.3 | Thấy kết cục đã kết thúc. Năm câu `closed` của Người quyết câu 4 trên vùng T17. `closed` không hiện là từ chối. | Đọc vùng T17 cho các câu đó. | Task T25, cột Giao diện. Người quyết câu 4. |
| AC-03.4 | Chưa đăng nhập: 401, ba câu đang có. | Gọi không header hợp lệ. | AC-03.4. |
| AC-03.5 | Không thấy dòng và đề xuất của người kia. Dữ liệu người kia không đổi. | So body GET. | AC-03.5. |

## Quy tắc phải chứng minh

| Thông tin | Liên quan tới T25 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-08 | Bệnh nhân chỉ phần của mình. | GET không có tham số chọn người khác. | `api.md`. |
| WL-BR-38 | Hạn đã ghi không tính lại vì tin chưa tới. Không tin lỗi riêng. | Đọc `expiresAt` và `messages`. | AC-03.2. |
| WL-BR-36 | Không số điện thoại, không mật khẩu trong body. | Đọc body. | `api.md`. |
| Nguyên tắc I | 14 ca cũ xanh. | Không sửa `api.test.js`. | Task-plan đoạn mở. |

## Giao diện

Đọc vùng T17 cho câu kết cục, gồm năm câu `closed`. Không sửa vùng trong ca này. Căn cứ: task T25.

## Dịch vụ và hợp đồng

`GET /api/my-waitlist`, cửa 401 và 403 khi nhân viên gọi. Không sửa bản đọc. Căn cứ: task T25. `api.md` hàng 403.

## Dữ liệu và trạng thái

Ca AC-03.2 ghi thẳng một dòng tin `status` `not_delivered`. Ca khác chỉ đọc qua HTTP. Không thêm request sản phẩm ghi trạng thái đó. Căn cứ: task T25. Người quyết câu 5.

## File mã cần đọc

`tests/api.test.js` mẫu runner và `migrateAndSeed({ reset: true })`. Vùng T17 để biết câu `closed` phải xuất hiện ở đâu. `api.md` hình `data`.

## Quy ước và ràng buộc áp vào T25

Không thêm thư viện kiểm thử. Ca gọi HTTP và đọc câu đã chốt trong file view. Ghi thẳng tin chỉ để dựng Given của AC-03.2, không thành hợp đồng mới. Căn cứ: task T25. SR14. Mục Người chốt.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T14 và T17.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-patient-view.test.js`. Cùng runner `tests/api.test.js`. |
| 2 | Đọc vùng bằng `fs.readFileSync` trên `public/js/views/patient.js`, `public/js/state.js` và `public/index.html`. Kỳ vọng có `patientWaitlist` và các câu T17 đã chốt. Dữ liệu của vùng thì `GET /api/my-waitlist`. Không trình duyệt, không jsdom. |
| 3 | Ba câu `accepted`, `declined`, `expired` lấy đúng `waitlistCopy` của T17. Sáu câu `closed` lấy Người quyết câu 4. Ca được khóa các câu đó. Tin `not_delivered` cài bằng `pool.query` từ `server.js`, không thêm route. |
