Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T29

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T29 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Hai mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T29, AC-10.1 đến AC-10.4 và AC-10.18, `api.md` HT-API-16 và activations, blueprint bước 2 đến 8.

T29 chứng minh hủy thành công qua view tạo đúng một đề xuất cho người đứng đầu, hạn 15 phút, hình thức của lịch vừa hủy, hai tin, dòng chờ chưa gỡ, slot vẫn `available`. Vế giờ trống của AC-10.1 do T33 chứng minh. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T29 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-10, AC-10.1, các vế có bước | Hủy thành công. Đúng một đề xuất `open` cho dòng Khẩn trong Given. Hạn 15 phút từ lúc tạo. `type` của lịch vừa hủy. Hai tin. Dòng chờ chưa gỡ. Slot `available`. Bệnh nhân được mời đọc đề xuất bằng GET của mình. Bệnh nhân khác không có tin mời. | Bấm đường hủy của T19. HT-API-16 giữ nguyên body lịch đã hủy, rồi activations. | Task T29. Blueprint bước 2–8. |
| AC-10.2 | Lịch đã xác nhận, hình thức `online`: đề xuất `type` `online`, vẫn một đề xuất cho dòng Khẩn. | Cùng đường hủy. | AC-10.2. |
| AC-10.3 | Chỉ dòng đúng bác sĩ của slot và dòng đúng chuyên khoa của bác sĩ đó vào tập. | Đọc người trên đề xuất. | AC-10.3. |
| AC-10.4 | Cùng mức: phút làm tròn xuống, rồi mốc ghi, rồi mã bệnh nhân. | Dựng hai dòng và đọc người được mời. | AC-10.4. |
| AC-10.18 | Dòng không có mức vẫn nhận đề xuất, coi là Thường. | Đọc đề xuất. | AC-10.18. |

Không chứng minh vế «không hiện giờ trống và không đặt được». Căn cứ: task T29. Bảng phủ: T33.

## Quy tắc phải chứng minh

WL-BR-13, WL-BR-18, WL-BR-19, WL-BR-27, WL-BR-36 trên lượt mời đầu. WL-BR-02: suất trong Given còn ít nhất 30 phút. Nguyên tắc I: body HT-API-16 không đổi. 14 ca cũ xanh, gồm ca «cancel appointment returns its slot to available».

## Giao diện

Bấm đường hủy của T19. Không sửa hai hàm trong ca này. Căn cứ: task T29, cột Giao diện.

## Dịch vụ và hợp đồng

HT-API-16 rồi `POST /api/waitlist/activations`. Bệnh nhân được mời dùng `GET /api/my-waitlist`. Không sửa route. Căn cứ: task T29.

## Dữ liệu và trạng thái

Đọc một đề xuất `open`, `expires_at`, `type`, tin `invited`, slot `available`. Căn cứ: task T29.

## File mã cần đọc

`tests/api.test.js` ca hủy trả slot về giờ trống, để không đổi kỳ vọng ca đó. Hai hàm `cancelAppointment` của T19.

## Quy ước và ràng buộc áp vào T29

Không thêm thư viện kiểm thử. Không sửa `listAvailable`. Vế giờ trống không được đổi thành kỳ vọng «vắng mặt» trong ca này.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T11, T12, T19. T12 có trong phụ thuộc vì Given AC-10.1 cần mức Khẩn đã lưu.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-first-offer.test.js`. Cùng runner `tests/api.test.js`. |
| 2 | «Bấm đường hủy» là hai HTTP của T19, cùng lời T24. Không trình duyệt. Đề xuất, hạn, hình thức, tin `invited` và `slots.status` đọc bằng HTTP và bằng `pool` khi cột không có trên JSON. Câu «Đã mời {patientName}» đọc trong `state.js`, không khóa một câu khác. |
