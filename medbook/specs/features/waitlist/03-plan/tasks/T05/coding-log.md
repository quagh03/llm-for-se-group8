Trạng thái: Đã chốt

# T05 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T05 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T05.

## Tóm tắt trước khi viết

Luật phép chọn một người. File: src/services/waitlistService.js.

Quy tắc được thực thi: WL-BR-12, WL-BR-13, WL-BR-14, WL-BR-15, WL-BR-16, WL-BR-23, WL-BR-33, WL-BR-34. selectOne khóa slot trước. past_start trước under_30. Chạm một đầu không trùng. Suất đã có lịch đang hoạt động thì dừng, không tin no_candidate hay exhausted.

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Luật phép chọn một người đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `src/services/waitlistService.js` | Phần của T05. |

## Quy tắc đã thực thi

WL-BR-12, WL-BR-13, WL-BR-14, WL-BR-15, WL-BR-16, WL-BR-23, WL-BR-33, WL-BR-34. selectOne khóa slot trước. past_start trước under_30. Chạm một đầu không trùng. Suất đã có lịch đang hoạt động thì dừng, không tin no_candidate hay exhausted.

Tiêu chí có chỗ đứng: AC-10.3, AC-10.4, AC-10.7, AC-10.10 … AC-10.16, AC-10.18, AC-11.1, AC-11.2.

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
