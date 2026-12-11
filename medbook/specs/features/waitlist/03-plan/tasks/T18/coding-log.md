Trạng thái: Đã chốt

# T18 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T18 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T18.

## Tóm tắt trước khi viết

Vùng xem nhân viên. File: public/index.html, public/js/views/staff.js, public/js/main.js.

Quy tắc được thực thi: Câu kind nhân viên dùng lại waitlistCopy. patientMessageStatus not_delivered hiện «Tin chưa tới». Không nút trả lời thay. Không hiện số điện thoại trên vùng này.

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Vùng xem nhân viên đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `public/index.html` | Phần của T18. |
| `public/js/views/staff.js` | Phần của T18. |
| `public/js/main.js` | Phần của T18. |

## Quy tắc đã thực thi

Câu kind nhân viên dùng lại waitlistCopy. patientMessageStatus not_delivered hiện «Tin chưa tới». Không nút trả lời thay. Không hiện số điện thoại trên vùng này.

Tiêu chí có chỗ đứng: AC-09, AC-11 ở phần ghi chú.

## Giả định

Không thêm giả định mới. Bốn câu đọc thêm trong repository (`findOfferById`, `findEntryForRead`, `listOfferIdsBySource`, `listMessageIdsBySource`) không đổi JSON đã chốt. Chúng chỉ để service đọc một đề xuất, một dòng đã gỡ, và chuỗi theo `source_appointment_id`, vì các câu T02 đã liệt kê không trả những cột đó. Quyết định giữ chúng nằm ở review của T02.

## Việc của task chưa làm

Việc của task sau không nằm ở đây. Phần kiểm thử của tiêu chí nằm ở task kiểm thử đã chỉ trong task-plan.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Diff của task nằm trong các file đã kê.
- [x] Quy tắc và tiêu chí của task có chỗ đứng trong mã.
- [x] Không thêm hợp đồng HTTP ngoài api.md. Không sửa hồ sơ đã chốt.
- [x] Chỗ đụng luồng đang chạy: route hủy, bookAppointment, createSlot, updateSlot giữ nguyên thân.

**Quyết định:** chốt C3.
