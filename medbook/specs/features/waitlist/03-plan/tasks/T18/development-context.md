Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T18

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T18 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Ba mục đang mở đã có lời ở cuối file. Câu kind lấy T05. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T18, `api.md` GET `/api/waitlist` và các POST vùng này gọi, Người quyết câu 3, câu 4, câu 5, `public/index.html`, `public/js/views/staff.js`, `public/js/main.js`.

T18 thêm vùng nhân viên trên `public/index.html` và hàm tải trong `public/js/views/staff.js`. `loadAfterLogin` gọi hàm đó cho vai nhân viên. Vùng tự nghe `medbook:reload`. Không thêm route.

## Story và tiêu chí

| Thông tin | Liên quan tới T18 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-09, AC-09.1 | Thấy mọi dòng `active`, mọi đề xuất, người đang được mời. | Vẽ từ `GET /api/waitlist`. | AC-09.1. Task T18. |
| US-09, AC-09.2 | Thấy kết cục `accepted`, `declined`, `expired` và câu `closed` đã chốt. Không đòi kết cục thu hồi của US-15. | Hiện câu `closed` cùng bản T17. | AC-09.2. Người quyết câu 4. Task T26 nói không đòi thu hồi; vùng không thêm trạng thái. |
| US-11, AC-11.1, AC-11.2 | Hiện câu của kind `no_candidate` và `exhausted`. | Hiện câu đã có chữ. | Task T18. Blueprint đoạn sau bảng tin. |
| US-11, AC-11.3, phần ghi chú | Không hiện hai câu US-11 khi suất còn đề xuất `open`. Việc không kèm tin là bản đọc T06. Vùng không vẽ hai kind đó nếu GET không trả. Vế giờ trống không thuộc T18. | Không thêm ghi chú giờ trống. | Task T18. Task-plan mục Ngoài task. |
| US-06 | Ô ghi giúp gửi body đã có `patientId` và một đích. Không thêm API tìm bệnh nhân. | Gọi `POST /api/waitlist-entries`. | Task T18. `api.md`. |
| US-07 | Nút gỡ gọi route gỡ. | Gọi hợp đồng đã có. | Task T18. |
| US-08 | Nút gán mức gọi `POST /api/waitlist-entries/:id/priority` với `urgent`, `high` hoặc `normal`. | Gọi hợp đồng đã có. | Task T18. |

Không có nút trả lời thay, chỉ người, bỏ qua, dừng chuỗi, hay gửi lại. Căn cứ: task T18. WL-BR-21 vế trả lời thay, WL-BR-29, WL-BR-38 vế gửi lại đã bỏ.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T18 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-08 | Nhân viên thấy mọi dòng và mọi đề xuất trên vùng này. | GET nhân viên. | WL-BR-08. |
| WL-BR-14, WL-BR-26 | Câu «không có người chờ phù hợp» và «đã xét hết danh sách, không ai nhận». | Hiện khi kind tương ứng có trong `messages`. | Blueprint. Task T18. |
| Người quyết câu 3 | `past_start`: «suất không được mời vì đã qua giờ bắt đầu». | Hiện khi kind là `past_start`. | Người quyết câu 3. Task T18. |
| `under_30` | «suất không được mời vì còn dưới 30 phút». | Hiện khi kind là `under_30`. | Blueprint. Task T18. |
| `invalid_slot` | «suất không hợp lệ vì giờ ngược hoặc chồng giờ». | Hiện khi kind là `invalid_slot`. | Blueprint hàng AC-10.11. |
| Người quyết câu 4 | Năm câu `closed` cùng bản T17, cộng «không còn hiệu lực» cho `not_valid`. | Cùng câu. | Task T18. |
| Người quyết câu 5 | `patientMessageStatus` `not_delivered` hiện là tin chưa tới. | Hiện cụm đó. | Task T18 chữ «tin chưa tới». `api.md`. |
| WL-BR-36, HT-API-14 | Vùng chờ không hiện số điện thoại. Danh sách lịch nhân viên vẫn kèm số điện thoại như hiện tại. | Không đưa phone vào vùng chờ. Không sửa HT-API-14. | Task T18. `api.md` mục hợp đồng đang có. |

## Giao diện

| Thông tin | Liên quan tới T18 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `public/index.html` | Thêm chỗ trong `#staffView`. | Thêm. Không xóa lịch hẹn và lịch làm việc. | Task T18. |
| `public/js/views/staff.js` | Thêm hàm tải. | Đổi. Không sửa `confirmAppointment`. `cancelAppointment` là T19. | Task T18 không nêu hai hàm đó. |
| `loadAfterLogin` | Một lời gọi trong nhánh nhân viên. | Thêm một lời gọi. | Task T18. |
| `medbook:reload` | Handler `main.js` giữ nguyên. Vùng tự nghe. | Thêm listener. | Task T18. Blueprint. |
| `escapeHtml`, `api` | Dùng lại. | Không sửa `api.js`. | Blueprint. |

`loadStaffAppointments` đang hiện `patientPhone`. Vùng chờ không lấy khối đó. Căn cứ: `staff.js`. Task T18.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T18 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `GET /api/waitlist` | Tải vùng. | Gọi. | Task T18. |
| `POST /api/waitlist-entries` | Body nhân viên: `patientId` và đúng một đích. Không gửi mức. | Gọi. | `api.md`. Task T18. |
| `POST /api/waitlist-entries/:id/remove` | Body rỗng. | Gọi. | `api.md`. |
| `POST /api/waitlist-entries/:id/priority` | `{ "priority": "urgent" \| "high" \| "normal" }`. | Gọi. | `api.md`. |
| Service và bảng | Không đụng. | Không sửa. | Task T18. |

## Dữ liệu và trạng thái

Không đụng. Căn cứ: task T18, cột Dữ liệu.

## File mã cần đọc

| File | Liên quan tới T18 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `public/js/views/staff.js` | `loadStaffAppointments`, `loadManageSlots`. | Thêm hàm. Không sửa nút Chặn giờ và không sửa `updateSlot`. | Task-plan mục Ngoài task. Impact-analysis hàng HT-API-11. |
| `public/js/main.js` | Nhánh nhân viên của `loadAfterLogin` đang gọi `loadAll` sau đó. | Thêm một lời gọi cho vai nhân viên. | Task T18. |
| `public/index.html` | `#staffView`. | Thêm chỗ. | Blueprint. |

## Quy ước và ràng buộc áp vào T18

Cùng ràng buộc giao diện thuần của T17. Nguyên tắc I: không sửa HT-API-09 để thêm ghi chú. Ghi chú nằm trên vùng mới. Căn cứ: impact-analysis hàng AC-11.1. Nguyên tắc VIII: ca xem nhân viên là T26, ca US-11 là T34.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T12, T13, T14. Câu kind và `waitlistCopy` của bệnh nhân đã chốt ở T05 và T17. T18 thêm phần nhân viên vào cùng object, không đổi câu bệnh nhân.

## Người chốt

Dấu của người dùng, 2026-12-09. Không thêm API tìm bệnh nhân.

| # | Lời |
| --- | --- |
| 1 | Trong `#staffView`, sau `div.cols`, thêm `<section id="staffWaitlist" class="panel" aria-label="Danh sách chờ">`. Tiêu đề `h2` là «Danh sách chờ». `NAV` nhân viên thêm `["staffWaitlist", "Danh sách chờ"]` sau «Lịch làm việc». Form `id="staffWaitlistForm"`: `input id="staffWaitlistPatientId" inputmode="numeric" aria-label="Mã bệnh nhân"`, và `select id="staffWaitlistTarget" aria-label="Đích chờ"` cùng kiểu value `doctor:<id>` hoặc `spec:<id>`. Nút submit `id="staffWaitlistAdd"` chữ «Ghi giúp». Không gửi mức. Mỗi dòng `active` có nút «Gỡ» và ba nút «Khẩn», «Ưu tiên», «Thường» gửi `urgent`, `high`, `normal`. Không ô gõ mức tự do. Ba vùng con: `staffWaitlistEntries`, `staffWaitlistOffers`, `staffWaitlistMessages`. `priority` null hiện «Thường». Mã ngoài ba giá trị hiện nguyên mã đã escape, để AC-10.12 còn thấy mức lạ. |
| 2 | Câu kind nhân viên ghi vào `waitlistCopy` của T17. `invited`: «Đã mời » cộng `patientName` của đề xuất có `offerId`. `accepted`: «Có lịch mới». `declined`: «Đã từ chối». `expired`: «Đã quá hạn». `no_candidate`: «không có người chờ phù hợp». `exhausted`: «đã xét hết danh sách, không ai nhận». `under_30`: «suất không được mời vì còn dưới 30 phút». `past_start`: «suất không được mời vì đã qua giờ bắt đầu». `invalid_slot`: «suất không hợp lệ vì giờ ngược hoặc chồng giờ». `invalid_type`: «suất không được mời vì hình thức không hợp lệ». `invalid_target`: «suất không được mời vì đích hoặc suất không còn dùng được». Hai câu cuối lấy T05. Không thêm trường chữ trên API. |
| 3 | Kết cục đề xuất dùng cùng dòng trạng thái và sáu câu `closed` của T17. `patientMessageStatus` `not_delivered` hiện «Tin chưa tới». `recorded` không thêm chữ. |
