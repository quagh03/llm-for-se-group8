Trạng thái: Đã chốt

# T03 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T03 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T03.

## Tóm tắt trước khi viết

Luật ghi dòng chờ. File: src/services/waitlistService.js.

Quy tắc được thực thi: WL-BR-04, WL-BR-05, WL-BR-06, WL-BR-07, WL-BR-09. createEntry. Mức luôn normal. 23505 của hai chỉ mục dòng chờ thành 409 «Đã có dòng chờ cho đích này».

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Luật ghi dòng chờ đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `src/services/waitlistService.js` | Phần của T03. |

## Quy tắc đã thực thi

WL-BR-04, WL-BR-05, WL-BR-06, WL-BR-07, WL-BR-09. createEntry. Mức luôn normal. 23505 của hai chỉ mục dòng chờ thành 409 «Đã có dòng chờ cho đích này».

Tiêu chí có chỗ đứng: AC-01.1 … AC-01.6, AC-06.1 … AC-06.5.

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
