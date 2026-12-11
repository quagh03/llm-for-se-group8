Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T31

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T31 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Ba mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T31, AC-10.7 đến AC-10.11 và AC-10.13, Người quyết câu 2 và câu 3, `api.md` HT-API-16, HT-API-10, HT-API-11.

T31 chứng minh các lối không tạo đề xuất. Không sửa service. Không sửa `createSlot` và `updateSlot`.

## Story và tiêu chí

| Thông tin | Liên quan tới T31 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-10, AC-10.7 | Dưới 30 phút: kind `under_30`, câu «suất không được mời vì còn dưới 30 phút». Ngày trong quá khứ hoặc đã qua giờ bắt đầu: kind `past_start`, câu «suất không được mời vì đã qua giờ bắt đầu». Không đề xuất. Slot vẫn `available`. Không dùng hai câu US-11. | Đọc tin nhân viên. | AC-10.7. Người quyết câu 3. Task T31. |
| AC-10.8 | Hủy trả 404, 409 hoặc 403: không toast thành công, không gọi kích hoạt, không phát reload. Đi qua hai hàm hủy của T19. HT-API-16 giữ 404, 409, 403. | Kỳ vọng không có lời gọi kích hoạt. | Task T31. Blueprint hàng AC-10.8. |
| AC-10.9 | Thêm slot hoặc mở chặn: không đề xuất. HT-API-10 và HT-API-11 giữ nguyên. | Gọi hai hợp đồng đó, đọc không có đề xuất mới. | AC-10.9. Task T31. |
| AC-10.10 | Hình thức lạ: không đề xuất, không lịch, slot `available`. Kind `invalid_type`. Không sửa thành `in_person`. | Đọc slot và đề xuất. | AC-10.10. |
| AC-10.11 | Giờ ngược hoặc chồng giờ: không đề xuất, danh sách chờ không đổi, slot `available`. Hai suất chạm đúng một đầu không tính chồng. | Kind `invalid_slot`. | AC-10.11. Người quyết câu 2. |
| AC-10.13 | Đích không còn thật hoặc slot không còn `available`: không đề xuất. Kind `invalid_target`. | Đọc không có đề xuất mới. | AC-10.13. |

## Quy tắc phải chứng minh

WL-BR-01 phần thêm slot và mở chặn không kích hoạt. WL-BR-02, WL-BR-03, WL-BR-16, WL-BR-17. HT-BR-09 các câu hủy đang có. HT-BR-14, HT-BR-16 giữ nguyên. Nguyên tắc I: không đổi mã lỗi HT-API-16, HT-API-10, HT-API-11.

## Giao diện

AC-10.8 đi qua hai hàm hủy của T19 và kỳ vọng không có lời gọi kích hoạt. Các lối khác task không nói bấm nút. Căn cứ: task T31, cột Giao diện.

## Dịch vụ và hợp đồng

HT-API-16, HT-API-10, HT-API-11, và activations khi lời gọi có xảy ra. Không sửa các route đó. Căn cứ: task T31.

## Dữ liệu và trạng thái

Không có đề xuất mới ở các lối trên. Slot vẫn `available` ở AC-10.7 và AC-10.10. Danh sách chờ không đổi ở AC-10.11. Căn cứ: task T31.

## File mã cần đọc

`tests/api.test.js` các ca tạo slot, mở lại slot, hủy. Hai hàm `cancelAppointment`. Không sửa.

## Quy ước và ràng buộc áp vào T31

Không thêm thư viện kiểm thử. Hai câu `invalid_type` và `invalid_target` lấy T05 đã chốt. Kind và câu đều được khóa.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T19. Các lối AC-10.9 không cần T19.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-no-offer.test.js`. Cùng runner `tests/api.test.js`. |
| 2 | «Đi qua hai hàm hủy» là gọi `POST /api/appointments/:id/cancel` với header bệnh nhân và với header nhân viên, đúng hai hàm T19. Ca 404, 409, 403 không gọi activations và không có đề xuất. Đọc hai file view để thấy activations đứng sau `await` hủy. Không trình duyệt. |
| 3 | Khóa đúng hai câu T05: «suất không được mời vì hình thức không hợp lệ» và «suất không được mời vì đích hoặc suất không còn dùng được», trong `state.js` và trong kind của GET nhân viên. |
