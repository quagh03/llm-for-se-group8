Trạng thái: Đã chốt

# T19 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T19 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện
> **Nguồn:** development-context.md đã chốt của T19.

## Tóm tắt trước khi viết

Lời gọi kích hoạt sau hủy trên view. File: public/js/views/patient.js, public/js/views/staff.js.

Quy tắc được thực thi: SR07. Sau hủy thành công và toast «Đã hủy lịch hẹn», gọi activations. Lỗi thì gọi lại đúng một lần rồi vẫn reload. Hủy ném lỗi thì không toast thành công, không kích hoạt, không reload. confirmAppointment và HT-API-16 không sửa.

Không còn mục Cần xác nhận trong development-context của task này.

## Task đã làm

Lời gọi kích hoạt sau hủy trên view đã nằm trong mã. Hợp đồng HTTP đang chạy HT-API-01 … HT-API-16 không đổi request, response hay mã lỗi.

## File đã thêm hoặc sửa

| File | Việc |
| --- | --- |
| `public/js/views/patient.js` | Phần của T19. |
| `public/js/views/staff.js` | Phần của T19. |

## Quy tắc đã thực thi

SR07. Sau hủy thành công và toast «Đã hủy lịch hẹn», gọi activations. Lỗi thì gọi lại đúng một lần rồi vẫn reload. Hủy ném lỗi thì không toast thành công, không kích hoạt, không reload. confirmAppointment và HT-API-16 không sửa.

Tiêu chí có chỗ đứng: AC-10.1, AC-10.2 ở cửa view. AC-10.8.

## Giả định

Không thêm giả định mới. Bốn câu đọc thêm trong repository (`findOfferById`, `findEntryForRead`, `listOfferIdsBySource`, `listMessageIdsBySource`) không đổi JSON đã chốt. Chúng chỉ để service đọc một đề xuất, một dòng đã gỡ, và chuỗi theo `source_appointment_id`, vì các câu T02 đã liệt kê không trả những cột đó. Quyết định giữ chúng nằm ở review của T02.

## Việc của task chưa làm

Việc của task sau không nằm ở đây. Không còn việc trong T19.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Diff của task nằm trong các file đã kê.
- [x] Quy tắc và tiêu chí của task có chỗ đứng trong mã.
- [x] Không thêm hợp đồng HTTP ngoài api.md. Không sửa hồ sơ đã chốt.
- [x] Chỗ đụng luồng đang chạy: route hủy, bookAppointment, createSlot, updateSlot giữ nguyên thân.

**Quyết định:** chốt C3.
