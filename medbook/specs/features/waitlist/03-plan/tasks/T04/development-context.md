Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T04

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T04 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. T04 không có mục mở riêng. Câu cập nhật mức lấy ở T02 đã chốt. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T04, `api.md` mục `POST /api/waitlist-entries/:id/priority`, `blueprint.md` hàng chuyển mức, `business-rules.md` WL-BR-09, `traceability.md`.

T04 thêm luật gán mức trong `waitlistService`. Nhân viên đổi `priority` của dòng `active` thành `urgent`, `high` hoặc `normal`. Route gắn ở T12. Người nhận đề xuất đầu sau khi hủy không thuộc T04.

## Story và tiêu chí

| Thông tin | Liên quan tới T04 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-08, AC-08.1 | Phần lưu mức: dòng đang Thường được gán Khẩn thì lưu `urgent`. Việc hủy và đề xuất đầu thuộc T05 và T24. | Cập nhật `priority`. Không chạy phép chọn. | Task T04. AC-08.1. |
| US-08, AC-08.2 | Phần lưu mức: đổi Khẩn xuống Thường thì lưu `normal`. Lần chọn sau không còn coi dòng đó là Khẩn là việc T05, khi đã đọc mức mới. | Cập nhật `priority`. | Task T04. AC-08.2. |
| US-08, AC-08.3 | Bệnh nhân gọi thì từ chối. Mức đang có giữ nguyên, không thành Khẩn và không thành Ưu tiên. | 403 «Không đủ quyền». Không ghi. | AC-08.3. `api.md` hàng 403. |

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T04 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-09 | Ba mức nằm trên dòng chờ. Nhân viên gán và đổi. Bệnh nhân không tự đặt Khẩn hay Ưu tiên. Không ghi người đổi và không đòi lý do. | Thực thi trên `waitlist_entries.priority`. | WL-BR-09. Task T04. `api.md`: không ghi người đã đổi mức và không đòi lý do. |
| Blueprint hàng chuyển mức | `active` sang `active` với `priority` mới, do nhân viên. Bệnh nhân gửi Khẩn hoặc Ưu tiên thì mức không đổi. | Đúng hàng đó. | Blueprint bảng «Trạng thái và chuyển», dòng chờ. |
| Gỡ và phép chọn | Dòng `removed` không đổi mức, không gọi phép chọn. | 409 «Dòng chờ không còn». | `api.md` hàng 409. Blueprint mục Đồng thời: gán mức trên dòng đã `removed` không ghi thêm, không gọi phép chọn. |

Thiếu `priority` hoặc giá trị ngoài `urgent`, `high`, `normal`: 400 «Mức ưu tiên không hợp lệ», dòng không đổi. Không có mã đó thì 404 «Không tìm thấy dòng chờ».

## Giao diện

Không có thành phần giao diện. Căn cứ: task T04, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T04 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlistService` | Thêm luật gán mức. Không gọi service khác. | Đổi file service. | Task T04. |
| `POST /api/waitlist-entries/:id/priority` | Câu lỗi đúng bảng. Thành công 200 và `data` là dòng với mức đã lưu, do route T12 bọc. `:id` không đọc ra số thì 404 là việc T12. | Hàm nhận dữ liệu đã tách. | Task T04, cột Hợp đồng. `api.md`. |
| Hàm ghi của T03 | Không đổi luật ghi. Ghi mới vẫn lưu `normal`. | Dùng lại. Không sửa luật ghi. | Task T03. `api.md` mục ghi dòng. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T04 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlist_entries.priority` | Đổi thành một trong ba mã khi luật cho phép. `recorded_at` và đích không thuộc việc đổi mức. | Cập nhật cột `priority`. | Task T04, cột Dữ liệu. |
| `patients` | Không thêm cột mức. | Không đổi. | WL-BR-09. Task T04. |
| Đề xuất và tin | Không tạo và không sửa. | Không đổi. | Task T04: người nhận đề xuất đầu nằm ở T05 và T24. |

## File mã cần đọc

| File | Liên quan tới T04 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/waitlistService.js` | Chỗ thêm luật, sau T03. | Đổi. | Task T04. |
| `src/repositories/waitlistRepository.js` | `findEntryById` và `updateEntryPriority`. | Gọi. Không viết SQL trong service. | Nguyên tắc III. Ngữ cảnh T02 mục Người chốt. |
| `src/errors.js` | `httpError`. | Dùng lại. | Blueprint. |

## Quy ước và ràng buộc áp vào T04

| Thông tin | Liên quan tới T04 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III | Luật ở service. Không SQL trong route. Route chưa gắn. | Áp vào hàm gán mức. | Nguyên tắc III. |
| Nguyên tắc I, II | Không đổi endpoint cũ. Không thêm thư viện. | Giữ. | Nguyên tắc I, II. |
| Nguyên tắc VII | Không bịa câu SQL ngoài T02. | Dùng `updateEntryPriority`. | Ngữ cảnh T02. Nguyên tắc VII. |
| Nguyên tắc VIII | Không thêm test. Ca mức là T24. | Không thêm test. | Task-plan. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T04: T03. T12 đứng sau và không thuộc việc của task này.

Không có rủi ro riêng của T04 trong `security-reliability-review.md`. Không sửa middleware.

## Người chốt

Dấu của người dùng, 2026-12-09. T04 không mở câu mới.

Câu cập nhật mức là `updateEntryPriority` của T02: `update … set priority = $2 where id = $1 and status = 'active' returning id`. Không có dòng trả về: nếu `findEntryById` không có dòng thì 404 «Không tìm thấy dòng chờ»; nếu dòng đã `removed` thì 409 «Dòng chờ không còn». Không viết câu SQL khác. `:id` không phải số là việc T12, đã chốt ở ngữ cảnh T12: service gọi `toInt`, `null` thì cùng câu 404.
