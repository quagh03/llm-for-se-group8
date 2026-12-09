Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T23

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T23 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Tên file đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T23, `api.md` mục remove, AC-07.

T23 chứng minh nhân viên gỡ được dòng bệnh nhân tự ghi, và người không phải nhân viên không gỡ hộ được. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T23 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-07, AC-07.1 | Nhân viên gỡ dòng đang còn. Dòng không còn để lần chọn xét. | POST remove với header nhân viên. Đọc dòng. | AC-07.1. |
| AC-07.2 | Hai đích, gồm dòng bệnh nhân tự ghi: chỉ dòng được gỡ biến mất, dòng kia giữ mốc. | Đọc dòng còn lại. | AC-07.2. Task T23, cột Dữ liệu. |
| AC-07.3 | Người không phải nhân viên gỡ dòng không phải của mình: 403, dòng không đổi. | Ca từ chối. | AC-07.3. |

## Quy tắc phải chứng minh

WL-BR-05 phần nhân viên gỡ mọi dòng và người khác nhận không đủ quyền. Nguyên tắc I: 14 ca cũ xanh. Ca không sửa route. Căn cứ: task T23. WL-BR-05.

## Giao diện

Không đụng. Căn cứ: task T23.

## Dịch vụ và hợp đồng

Gọi route gỡ. Không sửa service. Căn cứ: task T23.

## Dữ liệu và trạng thái

Đọc dòng còn lại: `status` và `recorded_at` của dòng không bị gỡ. Căn cứ: task T23.

## File mã cần đọc

`tests/api.test.js` mẫu runner. Route T13, không sửa.

## Quy ước và ràng buộc áp vào T23

Không thêm thư viện kiểm thử. Không thêm ca đề xuất `entry_removed`: ca đó là T22. Nguyên tắc VIII.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T13.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-staff-remove.test.js`. Cùng runner `tests/api.test.js`. Không thêm thư viện. Không trình duyệt. |
