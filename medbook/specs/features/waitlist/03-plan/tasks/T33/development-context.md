Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T33

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T33 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Tên file đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T33 và mục Ngoài task, AC-10.1 vế giờ trống, AC-10.17, AC-11.3 vế cùng nghĩa, `api.md` đoạn HT-API-12.

T33 chứng minh đánh đổi đã nhận: suất có đề xuất `open` vẫn `available`, vẫn có trong danh sách giờ trống đang chạy, và HT-API-12 vẫn trả 201. Lần đặt đó không đóng đề xuất. Kết quả kỳ vọng là hợp đồng cũ giữ nguyên, không phải Then viết ở tiêu chí gốc. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T33 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| AC-10.17 | Người khác đặt được suất đang có đề xuất `open`. Kỳ vọng của bản này: 201, đề xuất `open` còn, không đóng, không mời tiếp vì lần đặt. Then gốc nói đề xuất kết thúc ngay: không dùng Then đó. | Gọi HT-API-12. Đọc đề xuất sau 201. | Task T33. Task-plan mục Ngoài task. Traceability: quyết định không làm. |
| AC-10.1, vế giờ trống và chặn đặt | Suất đang mời vẫn có trong giờ trống đang chạy và vẫn đặt được. | HT-API-07 hoặc HT-API-08, rồi HT-API-12. | Bảng phủ AC-10.1. Task T33. |
| AC-11.3, vế cùng nghĩa | Cùng đánh đổi. Không sửa HT-API-09. | Không kỳ vọng suất biến mất khỏi giờ trống. | Task T33. Bảng phủ AC-11.3. |

## Quy tắc phải chứng minh

| Thông tin | Liên quan tới T33 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-28 | Cả mã không làm trong bản này. Ca chứng minh hợp đồng cũ, không chứng minh Then của WL-BR-28. | Không sửa `bookAppointment` và `listAvailable`. | Traceability mục quy tắc bị bỏ. Task T33. |
| HT-BR-05, HT-BR-12 | Slot `available` đặt được và có trong danh sách giờ trống đang chạy. | Kỳ vọng 201 và sự có mặt của slot. | `api.md`: HT-API-12 vẫn là đường đặt thường. |
| Nguyên tắc I | Không sửa HT-API-07, HT-API-08, HT-API-12 trong ca này. 14 ca cũ xanh. | Chỉ gọi. | Task T33. |

## Giao diện

Không đụng. Căn cứ: task T33.

## Dịch vụ và hợp đồng

HT-API-07, HT-API-08, HT-API-12. Không sửa các route đó. Phụ thuộc T15 để có đề xuất `open` trước khi đặt. Căn cứ: task T33.

## Dữ liệu và trạng thái

Đề xuất `open` còn sau 201 của đường đặt thường. Slot vẫn `available` cho đến khi đặt thường ghi `booked` theo HT-API-12 đang chạy. Ca đọc đề xuất không bị đóng bởi lần đặt. Căn cứ: task T33. `api.md` câu HT-API-12.

## File mã cần đọc

`tests/api.test.js` ca «patient can book an available slot» và ca hủy trả slot về giờ trống. Không sửa hai ca. `slotRepository.listAvailable` lọc `status = 'available'`. Không sửa.

## Quy ước và ràng buộc áp vào T33

Không thêm thư viện kiểm thử. Không sửa route để làm Then gốc thành đúng. Nguyên tắc I và VIII.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T15.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-tradeoff.test.js`. Cùng runner `tests/api.test.js`. Không thêm thư viện. Không sửa route cũ. Kỳ vọng là HT-API-07, HT-API-08 vẫn thấy suất `available`, và HT-API-12 trả 201. Đề xuất `open` còn sau 201. |
