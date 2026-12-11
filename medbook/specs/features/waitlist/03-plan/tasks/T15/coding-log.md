Trạng thái: Đã chốt

# T15 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T15 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T15.

## Tóm tắt trước khi viết

Hợp đồng kích hoạt. File: src/routes/waitlist.routes.js.

Quy tắc được thực thi: POST /api/waitlist/activations. Route hủy không gọi route này. past_start đi qua kind đã chốt. appointmentId không phải số: 400.

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Hợp đồng kích hoạt đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `src/routes/waitlist.routes.js` | Phần của T15. |

## Quy tắc đã thực thi

POST /api/waitlist/activations. Route hủy không gọi route này. past_start đi qua kind đã chốt. appointmentId không phải số: 400.

Tiêu chí có chỗ đứng: AC-10.1, AC-10.2, AC-10.8 ở cửa HTTP.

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
