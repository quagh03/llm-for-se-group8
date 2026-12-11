Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T10

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T10 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Câu kind lấy T05 đã chốt. Câu đọc chuỗi lấy T02. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T10, `api.md` mục `POST /api/waitlist/activations`, `blueprint.md` bước 6 đến 8 và đoạn gọi lại, `business-rules.md` WL-BR-01, `security-reliability-review.md` SR05, SR10.

T10 thêm một hàm nhận mã lịch đã hủy. Hàm mở giao dịch, khóa slot rồi khóa dòng lịch, và chỉ chạy phép chọn khi lịch đang khóa là `cancelled` và chưa có đề xuất hoặc tin mang `source_appointment_id` đó. Route gắn ở T15. View gọi ở T19. Hàm không sửa `cancelAppointment`.

## Story và tiêu chí

| Thông tin | Liên quan tới T10 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-10, AC-10.1, phần tạo một đề xuất | Sau hủy thành công, lịch đã `cancelled`, chưa có chuỗi: gọi T05. Given AC-10.1 thì người đứng đầu là dòng Khẩn, một đề xuất, hạn 15 phút, hình thức của lịch vừa hủy, hai tin, dòng chờ chưa gỡ, slot vẫn `available`. | Gọi phép chọn. Không tự chọn người ngoài T05. | Task T10. Blueprint bước 6–8. |
| US-10, AC-10.2 | Lịch nguồn `confirmed` sau khi hủy là `cancelled`, hình thức `online` nằm trên lịch vừa hủy và được T05 ghi lên đề xuất. Hàm không tách lịch đã xác nhận khỏi tập. | Cùng cửa, khi dòng lịch đang khóa là `cancelled`. | AC-10.2. WL-BR-01. |
| US-10, AC-10.8, phần không chạy | Lịch `booked` hoặc `confirmed`: không ghi đề xuất, không ghi tin. Câu 409 «Chỉ chọn người cho lịch đã hủy». Hủy không thành là view không gọi hàm này, việc T19. | Không ghi. | Task T10. `api.md` hàng 409. |
| US-11, AC-11.1, AC-11.2 | Khi T05 không tạo đề xuất, kind tin nhân viên là kind T05 trả, gồm các kind đã chốt. | Trả kind đó cho nhân viên. | Task T10. `api.md` dữ liệu ra nhân viên. |

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T10 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-01 | Chỉ khi lịch đang hoạt động đã thành `cancelled`. Thêm slot và mở chặn không đi qua hàm này. | Hàm chỉ nhận mã lịch. | WL-BR-01. Task-plan mục Ngoài task: `createSlot` và `updateSlot` giữ nguyên. |
| Gọi lại | Đã có đề xuất hoặc tin mang `source_appointment_id` thì không tạo đề xuất đầu, không ghi thêm tin, trả trạng thái chuỗi hiện có. Chưa có dòng nào mang mã đó thì chạy T05 trên dữ liệu lúc gọi. | Kiểm sau khi khóa, trong cùng giao dịch, trước khi ghi. | Blueprint đoạn gọi lại. SR05. |
| Thứ tự khóa | Khóa slot, rồi khóa dòng lịch. Không khóa lịch trước slot trong service này. | Đúng thứ tự. | Blueprint bước 6. Task T10. |
| Quyền | Bệnh nhân chỉ lịch của mình. Lịch của bệnh nhân khác: 403 «Không đủ quyền», không chọn người. Nhân viên với mọi lịch đã hủy. | Kiểm chủ trong service. | `api.md` hàng 403. SR09. |
| SR10 | `findDetailedById` có `patientPhone`. Không đưa số điện thoại và mật khẩu vào kết quả. | Dựng object từ trường `api.md`. | SR10. |

Hai kích hoạt lần đầu cùng lúc: giao dịch sau chờ khóa slot, thấy chuỗi của giao dịch trước, không tạo đề xuất thứ hai. Căn cứ: SR05 kết quả quan sát được.

## Giao diện

Không đụng view. View gọi ở T19. Căn cứ: task T10, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T10 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlistService` | Không gọi `appointmentService`. Không sửa `cancelAppointment`. | Thêm hàm. | Task T10. |
| `POST /api/waitlist/activations` | Bệnh nhân, khi hàm chạy xong và không lỗi: kết quả `ok`. Nhân viên, vừa tạo một đề xuất: đề xuất và tin. Nhân viên, không tạo đề xuất: `offer` null và tin. Nhân viên, đã có chuỗi: đề xuất `open` hiện có, hoặc `offer` null và tin kết cục đã ghi. Mã 200 và 201 là route T15. | Hàm trả các nhánh đó. | `api.md`. Task T10, cột Hợp đồng. |
| Lỗi | 400 «Thiếu appointmentId» khi không có mã hoặc mã không đọc ra số. 404 «Không tìm thấy lịch hẹn». 409 như trên. Lỗi nằm trên response của hàm này, không đổi mã và body HT-API-16 đã trả. | Trả lỗi của hàm. | `api.md`. |
| Kind `past_start` | Cộng vào kết quả nhân viên khi T05 trả kind đó. `api.md` chưa liệt kê kind này. | Lấy câu 3. Không sửa `api.md`. | Task T15 cũng ghi cộng kind này. Người quyết câu 3. |
| HT-API-16 | Giữ nguyên. Hàm này không được gọi từ route hủy. | Không sửa. | `api.md`: route hủy không gọi hợp đồng này. |

Bệnh nhân không kèm đề xuất của người khác và không kèm ghi chú chỉ dành cho nhân viên. Căn cứ: `api.md` dữ liệu ra bệnh nhân.

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T10 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `appointments` | Đọc lịch và khóa dòng. Không đổi trạng thái lịch. | Đọc và khóa. | Task T10. |
| `slots` | Khóa. T05 không đổi `status` khi chỉ tạo đề xuất. | Khóa. | Blueprint bước 6 và 7. |
| Đề xuất và tin | Ghi khi phép chọn tạo được, hoặc khi T05 ghi tin không gửi. Không ghi thêm nếu đã có chuỗi. | Ghi hoặc không ghi, theo cửa chuỗi. | Task T10, cột Dữ liệu. SR05. |

## File mã cần đọc

| File | Liên quan tới T10 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/appointmentService.js` | `cancelAppointment` giữ nguyên thân. | Không sửa. | Task T10. |
| `src/repositories/appointmentRepository.js` | `findForUpdate`, `findDetailedById`. | Gọi. Không sửa. | Blueprint bước 6. SR10. |
| `src/repositories/slotRepository.js` | `findForUpdate`. | Gọi. | Blueprint. |
| `src/services/waitlistService.js` | Hàm kích hoạt gọi T05 và phép so T06. | Đổi. | Task T10 phụ thuộc T05, T06. Blueprint hàng AC-10.5: kích hoạt ngay trước lúc định gửi có so hạn. |
| Ngữ cảnh T02 | `findChainBySourceAppointment` và `findAppointmentForActivation`. | Gọi. | Ngữ cảnh T02 mục Người chốt. |

## Quy ước và ràng buộc áp vào T10

| Thông tin | Liên quan tới T10 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc I | Response HT-API-16 không đổi dù hàm này lỗi. | Không sửa route hủy và không sửa `cancelAppointment`. | Nguyên tắc I. `api.md`. |
| Nguyên tắc III | Route hủy không chứa luật chờ và không gọi hàm này. | Không sửa `appointments.routes.js`. | Blueprint hàng route mới. Nguyên tắc III. |
| Nguyên tắc VIII | Không thêm test. Ca lượt mời đầu là T29. | Không thêm. | Task-plan. |
| Không việc nền | Chuỗi chưa gọi thì đứng. | Không thêm `setInterval`. | SR11. WL-BR-19. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T10: T05 và T06. T15 và T19 không thuộc việc của task này.

Rủi ro đã có: người được mời lúc gọi lại có thể khác người đứng đầu ngay sau hủy, vì phép chọn chạy trên dữ liệu lúc gọi. Không thêm bản ghi lựa chọn dở. Căn cứ: đoạn sau SR11.

## Người chốt

Dấu của người dùng, 2026-12-09.

Đã có chuỗi khi `findChainBySourceAppointment` trả một dòng. Khi đó không tạo đề xuất đầu và không ghi thêm tin. Chưa có dòng thì gọi phép chọn của T05. Câu `invalid_type` và `invalid_target` là hai câu T05 đã chốt. Hàm này không đặt câu khác. Lịch nguồn đọc bằng `findAppointmentForActivation`, không dùng `findDetailedById` để khỏi kéo `patientPhone` vào kết quả.
