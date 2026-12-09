Trạng thái: Đã chốt

# Vòng T02 … T34 — Ngữ cảnh kiểm thử

> **Bước:** D1 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người dẫn kiểm thử

Phạm vi là các task đã PASS ở handoff: T02 … T34. T01 đã có vòng chất lượng riêng trong các file đã chốt ở `04-quality/` và không bị ghi đè. US-12 … US-16 không nằm trong vòng này.

## Phần chức năng sẽ kiểm

Ghi dòng, gán mức, gỡ, xem, chấp nhận, từ chối, kích hoạt sau hủy, phép chọn, quá hạn, và hai vùng xem.

## Thành phần cần kiểm

`waitlistRepository.js`, `waitlistService.js`, `waitlist.routes.js`, `server.js` chỉ ở chỗ gắn router, `public/index.html`, `patient.js`, `staff.js`, `state.js`, `main.js`.

## Quy tắc và tiêu chí cần xác minh

WL-BR-04 … WL-BR-07, WL-BR-09, WL-BR-10, WL-BR-12 … WL-BR-20, WL-BR-23, WL-BR-24, WL-BR-26, WL-BR-27, WL-BR-30 … WL-BR-36, WL-BR-38, WL-BR-39.

AC-01.1 … AC-11.3 của các story Must. AC-10.17 theo đánh đổi đã nhận, không theo Then gốc «không đặt được».

## Luồng và chỗ nối

Hủy HT-API-16 xong thì view gọi `POST /api/waitlist/activations`. Đặt thường HT-API-12 không bị sửa. `medbook:reload` trong `main.js` giữ nguyên.

## Rủi ro cần ưu tiên

Hai lời chấp nhận cùng một đề xuất. Một lời chấp nhận cạnh một lần đặt thường. Quá hạn chỉ trong request. Suất đang mời vẫn đặt được.

## Loại kiểm thử

| Loại | Người chọn |
| --- | --- |
| Hợp đồng HTTP | Đã chọn. Đây là cửa các tiêu chí quan sát được. |
| Tích hợp qua cùng PostgreSQL của bài tập | Đã chọn. Ca không giả lập service. |
| Đầu cuối trên trình duyệt | Không chọn. Không thêm thư viện. Câu UI khóa bằng source. |

## Duyệt

Người phân tích, 2026-12-09.

- [x] Phạm vi khớp handoff PASS của T02 … T34.
- [x] Tiêu chí của các task đó có trong danh sách.
- [x] Đã chọn hợp đồng HTTP và tích hợp trên cơ sở dữ liệu bài tập. Không chọn trình duyệt.

**Quyết định:** chốt D1.
