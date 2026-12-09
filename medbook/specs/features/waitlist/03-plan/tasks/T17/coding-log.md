Trạng thái: Đã chốt

# T17 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T17 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T17.

## Tóm tắt trước khi viết

Vùng xem bệnh nhân. File: public/index.html, public/js/views/patient.js, public/js/state.js, public/js/main.js.

Quy tắc được thực thi: waitlistCopy một lần trong state.js. Sáu câu closed. Không thêm route. loadAfterLogin gọi loadPatientWaitlist. Vùng tự nghe medbook:reload. Handler reload trong main.js giữ nguyên.

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Vùng xem bệnh nhân đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `public/index.html` | Phần của T17. |
| `public/js/views/patient.js` | Phần của T17. |
| `public/js/state.js` | Phần của T17. |
| `public/js/main.js` | Phần của T17. |

## Quy tắc đã thực thi

waitlistCopy một lần trong state.js. Sáu câu closed. Không thêm route. loadAfterLogin gọi loadPatientWaitlist. Vùng tự nghe medbook:reload. Handler reload trong main.js giữ nguyên.

Tiêu chí có chỗ đứng: AC-03.1, AC-03.2, AC-03.3 và nút ghi, gỡ, chấp nhận, từ chối.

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
