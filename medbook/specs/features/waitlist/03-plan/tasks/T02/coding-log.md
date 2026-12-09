Trạng thái: Đã chốt

# T02 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T02 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T02.

## Tóm tắt trước khi viết

Repository SQL tham số hóa. File: src/repositories/waitlistRepository.js.

Quy tắc được thực thi: Nguyên tắc IV: mọi giá trị đi qua $1, $2, …. Câu update đề xuất có điều kiện status = 'open'. Không mã HTTP, không phép chọn.

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Repository SQL tham số hóa đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `src/repositories/waitlistRepository.js` | Phần của T02. |

## Quy tắc đã thực thi

Nguyên tắc IV: mọi giá trị đi qua $1, $2, …. Câu update đề xuất có điều kiện status = 'open'. Không mã HTTP, không phép chọn.

Tiêu chí có chỗ đứng: Nền SQL cho AC-04, AC-05, AC-10.5 và SR04. Bốn chỉ mục T01 không bị nới.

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
