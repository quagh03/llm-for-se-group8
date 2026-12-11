Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T26

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T26 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Hai mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T26, `api.md` GET `/api/waitlist`, AC-09, Người quyết câu 4.

T26 chứng minh nhân viên thấy mọi dòng và mọi đề xuất, gồm người đang được mời, và bệnh nhân không mở được GET này. Không đòi kết cục thu hồi của US-15. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T26 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-09, AC-09.1 | Mọi dòng `active`, mọi đề xuất, người đang được mời trên suất. | GET nhân viên. | AC-09.1. |
| AC-09.2 | Kết cục `accepted`, `declined`, `expired` và câu `closed` đã chốt. Không đòi «đã dừng khi thu hồi». | Đọc vùng T18 và body. | Task T26. Người quyết câu 4. |
| AC-09.3 | Chưa đăng nhập: 401. | Cửa `demoAuth`. | AC-09.3. |
| AC-09.4 | Bệnh nhân gọi GET này: 403 «Không đủ quyền». Không thấy dòng của người khác qua cửa đó. | Một lời gọi sai vai. | AC-09.4. `api.md`. |

## Quy tắc phải chứng minh

WL-BR-08. Không có số điện thoại trong body GET chờ. HT-API-14 vẫn kèm số điện thoại và không thuộc ca này. Căn cứ: task T26. `api.md` mục hợp đồng đang có. Nguyên tắc I.

## Giao diện

Đọc vùng T18. Không sửa vùng. Căn cứ: task T26.

## Dịch vụ và hợp đồng

`GET /api/waitlist`. Không sửa bản đọc. Căn cứ: task T26.

## Dữ liệu và trạng thái

Đọc qua HTTP. Không ghi `not_delivered` ở task này: ca cài tin là T25. `patientMessageStatus` có trong hợp đồng nhân viên. Căn cứ: `api.md`. Task T26, cột Dữ liệu: đọc qua HTTP.

## File mã cần đọc

`tests/api.test.js`. Vùng T18. `api.md` hình đề xuất có `patientMessageStatus`.

## Quy ước và ràng buộc áp vào T26

Không thêm thư viện kiểm thử. Câu `accepted`, `declined`, `expired` và sáu câu `closed` lấy T18 đã chốt. Ca được khóa đúng các chữ đó.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T14 và T18.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-staff-view.test.js`. Cùng runner `tests/api.test.js`. |
| 2 | Đọc vùng bằng `fs.readFileSync` trên `staff.js`, `state.js` và `index.html`. Kỳ vọng `staffWaitlist`, câu kind T18, và «Tin chưa tới». Dữ liệu thì `GET /api/waitlist`, không có số điện thoại. Không trình duyệt. |
