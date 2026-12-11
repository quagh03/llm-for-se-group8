Trạng thái: Đã chốt

# T01 — Đánh giá sẵn sàng

> **Bước:** D4 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người dẫn kiểm thử
> **Nguồn:** `qa-context.md`, `test-execution-report.md`, `test-analysis-report.md`, `handoff.md` của T01

Đánh giá này chỉ nói về schema T01 đã bàn giao. Nó không nói cả chức năng danh sách chờ đã sẵn sàng để phát hành.

## Từng quy tắc và tiêu chí trong phạm vi

| ID | Đã xác minh | Bằng chứng | Rủi ro hoặc hạn chế còn lại |
| --- | --- | --- | --- |
| WL-BR-04, WL-BR-06 | Rồi | Ca một đích, ca cả hai đích, ca không đích | Không |
| WL-BR-09 | Rồi | `priority` nằm trên dòng chờ; không có cột mới ở `patients` | Chưa có đường gán mức qua ứng dụng. Thuộc task sau |
| WL-BR-15, AC-10.15 | Rồi | Ca tuần tự và ca song song, một bệnh nhân một offer `open` | Chưa có câu tiếng Việt khi vi phạm |
| WL-BR-18 | Rồi | Offer hợp lệ lưu ảnh chụp lấy từ suất và mặc định `open` | Ca dùng lịch mẫu số 1 cho mọi offer. Không kiểm quy tắc “đúng lịch vừa hủy”. Quy tắc đó không thuộc T01 |
| WL-BR-36 | Rồi | Tin `patient` và tin `staff`; `patient_id` rỗng với tin nhân viên; không có cột điện thoại | Không có route đọc tin |
| AC-01.3 | Rồi | Dòng `removed` không chặn dòng mới, cả bác sĩ và chuyên khoa | Không |
| AC-01.5, AC-06.4 | Rồi | Lần ghi thứ hai bị từ chối, `recorded_at` cũ giữ nguyên; hai `insert` song song để lại một dòng | Chưa quan sát qua HTTP |
| AC-10.1, phần một offer `open` trên một suất | Rồi | Ca tuần tự và ca song song của `one_open_offer_per_slot` | Vế “suất đang mời không đặt được” không thuộc T01 và không được kiểm ở đây |
| AC-10.12, AC-10.18 | Rồi | Mức `later` và mức null đều lưu | Chưa có phép chọn đọc các mức này |
| Lời câu 3, `past_start` | Rồi | Tin `past_start` được lưu; `sms` bị từ chối | Chưa kiểm hết mười một mã `kind` |
| Lời 5, `closed_reason` | Rồi | Thiếu lý do, mã lạ, và lý do khi chưa `closed` đều bị từ chối; `slot_not_for_offer` được lưu | Không |
| Lời 6, không `on delete` | Mới đối chiếu mã | `migrate.js` không có `on delete` hay `on update` | Chưa chạy `delete` bệnh nhân. Phân tích D3 giữ việc này là chưa chạy, không phải lỗi |
| Lời 7 | Rồi | Seed không reset không ghi waitlist; reset khi đã có dòng chờ thì xong và xóa dòng đó | Hệ quả xóa khi reset là điều đã chấp nhận |
| Nguyên tắc I | Rồi | 14 test cũ pass trong cùng lệnh | 14 test đó không đọc ba bảng mới. 22 ca kia mới đọc |
| Nguyên tắc V, bốn chỉ mục | Rồi | Đủ tên chỉ mục; mỗi chỉ mục có một ca song song để lại đúng một dòng | Ca song song là SQL, không phải request HTTP |
| Mục tiêu migrate chạy lại | Rồi | `migrate()` lần hai giữ `id` và `recorded_at` | `if not exists` không sửa một bảng đã tạo bởi câu SQL khác |

## Đề xuất

Sẵn sàng cho bước tiếp.

Căn cứ: handoff T01 là PASS; lần `npm test` cuối 36 pass, 0 fail; không còn lỗi mở trong báo cáo phân tích. Bước tiếp của phần này là T02, repository. Không phải phát hành chức năng, và không phải làm T20.

Rủi ro và hạn chế giữ nguyên như bảng trên và như `test-analysis-report.md`: chưa có câu tiếng Việt, chưa chạy `delete` bệnh nhân, ca đồng thời chưa đi qua HTTP, `reset: true` xóa dòng chờ, migrate không chữa bảng đã tạo lệch. Không có mục nào trong số đó là lỗi còn mở của T01.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Mỗi tiêu chí trong phạm vi schema có trạng thái và bằng chứng, hoặc được ghi là chưa chạy (`delete` bệnh nhân; vế HTTP của các tiêu chí).
- [x] Rủi ro còn lại khớp báo cáo phân tích: không có lỗi mở; các hạn chế trên không bị bỏ.
- [x] Quyết định dưới đây là quyết định cuối của vòng T01, không phải lời đề xuất còn trống.

**Người quyết:** Sẵn sàng cho bước tiếp. Được bắt đầu T02. Không gọi là sẵn sàng phát hành danh sách chờ. Không quay lại pha C của T01.
