Trạng thái: Đã chốt

# T07 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T07 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T07.

## Tóm tắt trước khi viết

Luật gỡ dòng. File: src/services/waitlistService.js.

Quy tắc được thực thi: WL-BR-05. removeEntry. Offer open còn hạn thành closed / entry_removed rồi chọn người kế. Offer quá hạn được so hạn trước. Dòng đã removed thì 409, không chọn tiếp.

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Luật gỡ dòng đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `src/services/waitlistService.js` | Phần của T07. |

## Quy tắc đã thực thi

WL-BR-05. removeEntry. Offer open còn hạn thành closed / entry_removed rồi chọn người kế. Offer quá hạn được so hạn trước. Dòng đã removed thì 409, không chọn tiếp.

Tiêu chí có chỗ đứng: AC-02.1 … AC-02.3, AC-07.1 … AC-07.3.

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
