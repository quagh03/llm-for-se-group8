Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T32

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T32 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Hai mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T32, AC-10.12, AC-10.14, AC-10.15, AC-10.16, Người quyết câu 1 và câu 2.

T32 chứng minh phép chọn bỏ dòng hỏng mức, bỏ người trùng giờ, bỏ người đang giữ đề xuất khác, và dừng khi người đó đã có lịch trên đúng slot. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T32 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-10, AC-10.12 | Mức ngoài ba giá trị: dòng vẫn còn, lần chọn không dừng, người hợp lệ kế được xét. | Đọc dòng mức lạ còn sau kích hoạt. | AC-10.12. Task T32. |
| AC-10.14 | Trùng giờ thì bỏ, xét người kế, không dời lịch cũ. Lịch kết thúc đúng giờ bắt đầu của suất thì không bị bỏ vì trùng giờ. | Đọc người trên đề xuất và lịch cũ. | AC-10.14. Người quyết câu 2. |
| AC-10.15 | Đang giữ đề xuất `open` khác: bỏ qua, đề xuất cũ giữ nguyên. Chỉ mục `one_open_offer_per_patient` còn hiệu lực. | Đọc đề xuất cũ. | AC-10.15. Task T32. |
| AC-10.16 | Đã có lịch đang hoạt động trên đúng slot: không đề xuất, không lịch mới, không tin `no_candidate`, không tin `exhausted`. | Đọc không có các dòng đó. | AC-10.16. Người quyết câu 1. |

## Quy tắc phải chứng minh

WL-BR-10, WL-BR-15, WL-BR-33, WL-BR-34. Không thêm luật cấm trùng giờ trên HT-API-12. Căn cứ: AC-10.14. Task-plan mục Ngoài task.

## Giao diện

Không đụng. Căn cứ: task T32.

## Dịch vụ và hợp đồng

`POST /api/waitlist/activations`. Ghi dòng để có người chờ là `POST /api/waitlist-entries` vì phụ thuộc T11. Không sửa hai route. Căn cứ: task T32, phụ thuộc T11 và T15.

## Dữ liệu và trạng thái

Dòng mức lạ vẫn còn. Đề xuất cũ của suất khác giữ nguyên. Không có đề xuất mới và không có lịch mới ở AC-10.16. Căn cứ: task T32.

## File mã cần đọc

`tests/api.test.js` mẫu runner. Route activations của T15, không sửa.

## Quy ước và ràng buộc áp vào T32

Không thêm thư viện kiểm thử. Không nới `one_open_offer_per_patient`. Nguyên tắc I và V.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T11 và T15.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-skip.test.js`. Cùng runner `tests/api.test.js`. |
| 2 | Dòng mức lạ cài bằng `pool.query` vào `waitlist_entries.priority`, một chuỗi ngoài `urgent`, `high`, `normal`. Cột không CHECK nên lệnh được. Không thêm route sản phẩm. API gán mức vẫn chỉ nhận ba mã. Sau phép chọn, dòng đó còn, `priority` không đổi. |
