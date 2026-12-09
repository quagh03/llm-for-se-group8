Trạng thái: Đã chốt

# T08 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T08 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T08.

## Tóm tắt trước khi viết

Luật chấp nhận. File: src/services/waitlistService.js.

Quy tắc được thực thi: WL-BR-20, WL-BR-30, WL-BR-31, WL-BR-33, WL-BR-34, WL-BR-35, SR01, SR04. Khóa slot rồi khóa lịch của bệnh nhân. Không đi qua bookAppointment. 23505 one_active_appointment_per_slot: rollback, giao dịch mới đóng not_valid, 409 «Suất đã có người nhận». Slot đã booked vì đặt thường ghi trước cũng trả câu đó.

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Luật chấp nhận đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `src/services/waitlistService.js` | Phần của T08. |

## Quy tắc đã thực thi

WL-BR-20, WL-BR-30, WL-BR-31, WL-BR-33, WL-BR-34, WL-BR-35, SR01, SR04. Khóa slot rồi khóa lịch của bệnh nhân. Không đi qua bookAppointment. 23505 one_active_appointment_per_slot: rollback, giao dịch mới đóng not_valid, 409 «Suất đã có người nhận». Slot đã booked vì đặt thường ghi trước cũng trả câu đó.

Tiêu chí có chỗ đứng: AC-04.1 … AC-04.9.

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
