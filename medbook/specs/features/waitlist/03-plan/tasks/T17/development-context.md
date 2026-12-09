Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T17

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T17 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Ba mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T17, `api.md` các hợp đồng vùng này gọi, `blueprint.md` hàng vùng xem bệnh nhân và `loadAfterLogin`, Người quyết câu 4 và câu 5, `public/index.html`, `public/js/views/patient.js`, `public/js/main.js`, `public/js/api.js`, `public/js/state.js`.

T17 thêm vùng trên `public/index.html` và hàm tải trong `public/js/views/patient.js`. Sau khi vào ứng dụng, `loadAfterLogin` trong `public/js/main.js` gọi hàm đó cho vai bệnh nhân. Vùng tự nghe `medbook:reload`. Handler reload đang có trong `main.js` giữ nguyên. Không thêm route.

## Story và tiêu chí

| Thông tin | Liên quan tới T17 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-03, AC-03.1 | Thấy đích đang chờ, đề xuất đang mở, thời điểm hết hạn. Không thấy phần người khác. | Vẽ từ `GET /api/my-waitlist`. | AC-03.1. Task T17. |
| US-03, AC-03.2 | Hạn trên đề xuất là hạn đã ghi. Tin `not_delivered` không sinh thêm một dòng lỗi. | Không thêm dòng lỗi. | AC-03.2. Task T17. Người quyết câu 5. |
| US-03, AC-03.3 | Thấy đề xuất đã kết thúc và kết cục. `closed` không hiện là từ chối. | Hiện câu đã chốt cho `closedReason`. | AC-03.3. Người quyết câu 4. |
| US-01 | Nút trên cùng vùng gọi `POST /api/waitlist-entries` với một đích. | Gọi hợp đồng đã có. | Task T17. |
| US-02 | Nút gỡ gọi `POST /api/waitlist-entries/:id/remove` cho dòng của mình. | Gọi hợp đồng đã có. | Task T17. |
| US-04, US-05 | Nút chấp nhận hoặc từ chối đề xuất đang mở gọi `POST /api/waitlist-offers/:id/respond` với `choice` «chấp nhận» hoặc «từ chối». | Gọi hợp đồng đã có. | Task T17. `api.md`. |

AC-03.4 và AC-03.5 không có tham số chọn bệnh nhân trên vùng. GET không có tham số đó. Căn cứ: `api.md`.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T17 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-36 | Tin trong MedBook sau khi đã đăng nhập. Không SMS, email. Chống chèn HTML bằng `escapeHtml`. | Dùng `escapeHtml` cho chữ lấy từ API. | Blueprint hàng `escapeHtml`. WL-BR-36. |
| WL-BR-18 | Tên bác sĩ, chuyên khoa, ngày, giờ, hình thức và hạn hiện từ đề xuất. | Hiện các trường offer. | Task T17. WL-BR-18. |
| Người quyết câu 4 | `not_valid`: «không còn hiệu lực». `entry_removed`: «dòng chờ đã được gỡ». `overlap`: «trùng giờ với lịch đang có». `not_on_list`: «không còn trong danh sách chờ». `slot_not_for_offer`: «suất không còn dành cho đề xuất này». `already_on_slot`: «đã có lịch trên suất này». | Hiện đúng các câu đó khi `status` là `closed`. | Người quyết câu 4. Task T17. |
| Người quyết câu 5 | Không sinh dòng lỗi vì `not_delivered`. | Không thêm dòng. | Người quyết câu 5. |
| WL-BR-08 | Vùng chỉ của vai bệnh nhân. | Gọi trong nhánh bệnh nhân của `loadAfterLogin`. | Blueprint hàng `loadAfterLogin`. |

Đích dòng chờ hiện bằng `doctorId` hoặc `specializationId` mà GET trả. Không thêm trường tên đích. Căn cứ: task T17. Task T06.

## Giao diện

| Thông tin | Liên quan tới T17 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `public/index.html` | Thêm chỗ đặt vùng trong phần bệnh nhân. `patientView` đang có. | Thêm chỗ. Không xóa vùng lịch, bác sĩ, khung giờ. | Task T17. Blueprint hàng `index.html`. |
| `public/js/views/patient.js` | Thêm hàm tải. | Đổi file. | Task T17. |
| `loadAfterLogin` | Một lời gọi trong nhánh `state.user.role === "patient"`. | Thêm một lời gọi. | Task T17. `main.js` hàm `loadAfterLogin`. |
| `medbook:reload` | Handler trong `main.js` đang gọi `loadAll`. Giữ nguyên handler đó. Vùng tự nghe sự kiện. | Thêm listener trên vùng. Không sửa listener đang có. | Task T17. Blueprint hàng `main.js`. |
| `public/js/api.js` | `api` gửi header và trả `payload.data`. `escapeHtml`. `toast`. | Dùng lại. Không sửa. | Blueprint. Task T17. |

`labels` trong `state.js` đang có `in_person`: «Khám trực tiếp», `online`: «Tư vấn online». Vùng chờ dùng hai chuỗi đó, đã chốt ở mục Người chốt, vì `type` của đề xuất là cùng hai mã của lịch.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T17 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `GET /api/my-waitlist` | Tải vùng. | Gọi. | Task T17. |
| `POST /api/waitlist-entries` | Body một đích, không gửi mức, không gửi `patientId`. | Gọi. | `api.md` dữ liệu vào bệnh nhân. Task T17. |
| `POST /api/waitlist-entries/:id/remove` | Body rỗng. | Gọi. | `api.md`. |
| `POST /api/waitlist-offers/:id/respond` | `choice` đúng hai chữ đã chốt. | Gọi. | `api.md`. |
| Service | Không đụng. | Không sửa file service. | Task T17, cột Dịch vụ. |

Không thêm route. Căn cứ: task T17.

## Dữ liệu và trạng thái

Không đụng bảng. Vùng chỉ đọc và gọi hợp đồng đã có. Căn cứ: task T17, cột Dữ liệu.

## File mã cần đọc

| File | Liên quan tới T17 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `public/js/main.js` | `loadAfterLogin`, listener `medbook:reload` gọi `loadAll`. | Thêm một lời gọi. Không sửa listener. | Task T17. |
| `public/js/views/patient.js` | `loadMyAppointments`, `cancelAppointment`. | Thêm hàm. Không sửa `cancelAppointment`: việc đó là T19. | Task T17 không nêu hàm hủy. |
| `public/index.html` | `#patientView`. | Thêm chỗ trong view bệnh nhân. | Blueprint. |
| `public/js/api.js` | `api`, `escapeHtml`. | Dùng lại. | Task T17. |
| `public/js/ui.js` | `onClick` bắt lỗi và `toast(error.message)`. | Đọc mẫu nút. Hồ sơ không nói phải dùng `onClick`. | Mã đang có. |

## Quy ước và ràng buộc áp vào T17

| Thông tin | Liên quan tới T17 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Ràng buộc kỹ thuật | HTML/CSS/JavaScript thuần, ES module, không framework, không bước build. | Giữ. | `10-nguyen-tac-va-rang-buoc.md`. |
| Nguyên tắc II | Không thêm thư viện giao diện. | Không thêm. | Nguyên tắc II. |
| Nguyên tắc I | Không đổi màn lịch và khung giờ đang có ngoài một lời gọi tải vùng. | Không sửa `loadSlots`, `bookAppointment`. | Nguyên tắc I. Task T17 chỉ thêm vùng và một lời gọi. |
| Nguyên tắc VIII | Không thêm test. Ca xem bệnh nhân là T25. | Không thêm. | Task-plan. |
| WL-BR-39 | Không sửa bốn endpoint chỉ đọc. | Không sửa. | WL-BR-39. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T14 và T16.

## Người chốt

Dấu của người dùng, 2026-12-09. Ba mục mở của bản nháp. Không thêm API. Không thêm thư viện. Chữ lấy từ hợp đồng và từ nhãn đang có.

| # | Lời |
| --- | --- |
| 1 | Trong `#patientView`, sau panel «Lịch của tôi», thêm `<section id="patientWaitlist" class="panel" aria-label="Danh sách chờ">`. Tiêu đề `h2` là «Danh sách chờ». Trong `NAV` của bệnh nhân ở `main.js`, thêm mục `["patientWaitlist", "Danh sách chờ"]` sau «Lịch của tôi», cùng kiểu nút cuộn đang có. Form `id="patientWaitlistForm"`: một `select id="patientWaitlistTarget" aria-label="Đích chờ"`, option lấy từ `state.doctors` và `state.specializations` đã tải, value `doctor:<id>` hoặc `spec:<id>`, đúng một đích. Nút submit `id="patientWaitlistAdd"` chữ «Ghi danh». Không ô `patientId`, không ô mức. Mỗi dòng `active` có nút «Gỡ», `data-remove` là id dòng. Mỗi đề xuất `open` có nút «Chấp nhận» `data-accept` và nút «Từ chối» `data-decline`. Ba vùng con: `patientWaitlistEntries`, `patientWaitlistOffers`, `patientWaitlistMessages`. |
| 2 | Câu kind bệnh nhân, ghi một lần trong `state.js` dưới tên `waitlistCopy`, T18 dùng lại, không chép câu khác. `accepted`: «Lịch đã đặt, chờ xác nhận». `declined`: «Đề xuất đã kết thúc. Kết cục: đã từ chối». `expired`: «Đề xuất đã kết thúc. Kết cục: quá hạn». `invited` không có câu riêng: hiện các trường WL-BR-18 của đề xuất. `closed` dùng đúng sáu câu Người quyết câu 4, không hiện chữ từ chối. Dòng trạng thái đề xuất: `open` «Đang mời», `accepted` «Đã chấp nhận», `declined` «Đã từ chối», `expired` «Quá hạn». |
| 3 | Hình thức dùng `labels.in_person` và `labels.online`. Cùng hai mã `type` của lịch đang có. Không đặt cặp chữ mới. |
