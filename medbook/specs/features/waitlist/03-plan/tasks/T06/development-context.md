Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T06

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T06 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Hai mục đang mở đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T06, `api.md` hai GET và đoạn mở đầu về phép so hạn, `blueprint.md` hàng AC-10.5, `business-rules.md` WL-BR-08, WL-BR-19, WL-BR-24, WL-BR-36, WL-BR-38, `security-reliability-review.md` SR04.

T06 tách phép so hạn trong `waitlistService` để các hàm xem, phản hồi, gỡ và kích hoạt gọi trong cùng request, và thêm bản đọc của bệnh nhân cùng bản đọc của nhân viên. Route gắn ở T14.

## Story và tiêu chí

| Thông tin | Liên quan tới T06 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| AC-10.5, phần so hạn | Đề xuất `open` mà thời điểm hiện tại lớn hơn `expires_at` thành `expired`, dòng chờ còn, người đó không được xét lại đúng slot, rồi gọi phép chọn nếu lần gửi kế còn ít nhất 30 phút. Đúng bằng `expires_at` vẫn là `open`. Hạn mới tính từ lúc đề xuất mới được tạo. | Thêm phép so, gọi T05 khi còn đủ 30 phút. | Task T06. AC-10.5. WL-BR-24. Blueprint hàng AC-10.5. |
| US-03, AC-03.1 | Bản đọc bệnh nhân: dòng `active` của mình, đề xuất của mình, hạn đã ghi. Không có dòng hay đề xuất của người khác. | Thêm bản đọc. | AC-03.1. `api.md` GET `my-waitlist`. |
| US-03, AC-03.2 | Tin đã `not_delivered`: bệnh nhân vẫn thấy đề xuất và hạn đã ghi, không thêm tin lỗi, không tính lại hạn. Không có hàm ghi `not_delivered`. | Đọc trạng thái đã có. Không ghi trạng thái đó. | AC-03.2. Người quyết câu 5. SR14. |
| US-03, AC-03.3 | Thấy đề xuất đã kết thúc và kết cục. `closed` không phải từ chối. Câu trên vùng xem thuộc T17. Bản đọc trả `status` và `closedReason`. | Trả trạng thái đã ghi. Không thêm kind thu hồi. | AC-03.3. Người quyết câu 4: không thêm kind tin, thu hồi US-15 không có trạng thái. |
| US-03, AC-03.5 | Không thấy phần của người khác. Không tham số chọn bệnh nhân khác. | Lọc theo bệnh nhân đang đăng nhập. | AC-03.5. `api.md`. |
| US-09, AC-09.1 | Nhân viên thấy mọi dòng `active`, mọi đề xuất, người đang được mời. | Bản đọc nhân viên. | AC-09.1. |
| US-09, AC-09.2 | Thấy kết cục `accepted`, `declined`, `expired` và `closed`. Không đòi kết cục thu hồi. | Trả các trạng thái đang có. | AC-09.2. Task T26 nói không đòi thu hồi; bản đọc không thêm trạng thái. Người quyết câu 4. |
| US-09, AC-09.4 | Bệnh nhân không nhận bản đọc này. Cửa 403 là route T14 khi bệnh nhân gọi GET nhân viên. Hàm nhận vai đã tách. | Hàm của nhân viên không trả dữ liệu cho bệnh nhân. | AC-09.4. Task T06, cột Hợp đồng. |
| US-11, AC-11.3, phần tin | Suất còn đề xuất `open` thì `messages` không kèm `no_candidate` và không kèm `exhausted`. Vế giờ trống của AC-11.3 không thuộc T06. | Lọc tin trên bản đọc. | Task T06. `api.md` GET `/api/waitlist`. Blueprint: chỗ xem không trả hai câu đó khi còn đề xuất `open`. |

AC-03.4 và AC-09.3 là cửa 401 của `demoAuth`, gắn ở route, không thuộc hàm đã nhận người dùng. Căn cứ: `api.md` đoạn đầu.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T06 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-19 | So thời điểm hiện tại với `expires_at` đã ghi. Không việc nền. Đúng mốc vẫn trong hạn. Lớn hơn mốc là quá hạn. | Phép so trong request. | WL-BR-19. RV03 trong impact-analysis. |
| WL-BR-24 | Qua hạn: `expired`, dòng chờ còn, không xét lại đúng slot, rồi người kế cùng điều kiện 30 phút. | Gọi phép chọn của T05 sau khi cập nhật có điều kiện thành công. | WL-BR-24. |
| SR04 | Update không trả dòng thì dừng: không đề xuất kế, không lịch, không tin của lượt đó. Hai GET vẫn 200. Cách lấy giờ là RV12, không trộn `now()` của PostgreSQL với giờ của request. | Dùng một cách lấy giờ của blueprint. | SR04 cách giảm. Task T06. |
| WL-BR-08 | Bệnh nhân chỉ phần của mình. Nhân viên thấy mọi dòng `active` và mọi đề xuất. | Hai bản đọc. | WL-BR-08. |
| WL-BR-36 | Tin `audience` `patient` chỉ trong bản bệnh nhân đó. Tin `staff` chỉ trong bản nhân viên. Không số điện thoại, không mật khẩu. | Đúng hình `api.md`. | WL-BR-36. `api.md` đoạn tin. |
| WL-BR-38 | `patientMessageStatus` là `recorded` hoặc `not_delivered`, lấy từ tin `audience` `patient` của đề xuất. Hợp đồng bệnh nhân không có trường này. Hạn không tính lại. Không gửi lại. | Thêm trường trên bản nhân viên. Không thêm request ghi. | `api.md` GET `/api/waitlist`. Người quyết câu 5. |
| WL-BR-18 | Tên bác sĩ và chuyên khoa trên đề xuất đọc bằng khóa ngoại lúc trả. Dòng chờ trả `doctorId` hoặc `specializationId`, không thêm trường tên đích. | Đọc lúc trả. Không thêm cột. | Task T06, cột Dữ liệu. Blueprint: tên đọc bằng khóa ngoại lúc trả. |

Request được so hạn, đã liệt kê: kích hoạt ngay trước lúc định gửi, bệnh nhân mở chỗ của mình, bệnh nhân gửi phản hồi, nhân viên xem đề xuất, gỡ dòng đang giữ đề xuất. T06 cung cấp phép so để các hàm đó gọi. Không thêm request ngoài danh sách. Căn cứ: blueprint hàng AC-10.5. SR11.

## Giao diện

Không có thành phần giao diện. Căn cứ: task T06, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T06 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `GET /api/my-waitlist` | `data.entries`, `data.offers`, `data.messages` đúng `api.md`. `entries` chỉ dòng `active`. `offers` gồm đang mở và đã kết thúc của người đó. `messages` chỉ tin `patient` của người đó. `expiresAt` là hạn đã ghi. | Thêm bản đọc. Route ở T14. | Task T06. `api.md`. |
| `GET /api/waitlist` | `entries` mọi dòng `active`. `offers` mọi đề xuất. `messages` tin `staff`. Mỗi đề xuất `open` cho biết suất đang mời ai. | Thêm bản đọc. | `api.md`. |
| Hình đề xuất và dòng | Đề xuất có các trường JSON trong `api.md`, gồm `patientName`, `closedReason`. Dòng có `id`, `patientId`, `patientName`, `doctorId`, `specializationId`, `priority`, `recordedAt`, `status`. Đúng một trong hai id đích khác null. | Trả đúng các trường đó. | `api.md` đoạn đầu. |
| Hình tin | `id`, `audience`, `kind`, `status`, `slotId`, `offerId`, `createdAt`. | Trả đúng các trường đó. Không thêm cột câu. | `api.md`. Ngữ cảnh T01. |
| `expiresAt`, `recordedAt`, `createdAt` | ISO 8601 có đuôi `+07:00`. `date` là `YYYY-MM-DD`. `startTime` và `endTime` là `HH:MM`. | Chuỗi đã ra từ `to_char` của T02. Service không định dạng lại. | `api.md` đoạn đầu. Ngữ cảnh T02 mục Người chốt. |
| Phép chọn T05 | Gọi khi lần gửi kế còn ít nhất 30 phút. Không sửa luật phép chọn. | Gọi. | Task T06. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T06 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlist_offers.status` | `open` quá `expires_at` thành `expired` bằng câu update có điều kiện. | Cập nhật khi so hạn thấy quá. | Task T06. SR04. |
| Ba bảng | Đọc để lắp bản đọc. | Đọc. | Task T06. |
| `patients`, `doctors`, `specializations` | Tên lúc trả, bằng khóa ngoại. Không sửa hồ sơ. | Đọc. | Blueprint. WL-BR-39. |
| `not_delivered` | Không có hàm ghi. | Không ghi. | Task T06. Người quyết câu 5. |

## File mã cần đọc

| File | Liên quan tới T06 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/waitlistService.js` | Chỗ phép so và hai bản đọc. | Đổi. | Task T06. |
| `src/repositories/appointmentRepository.js` | `to_char` đang ra `YYYY-MM-DD` và `HH24:MI` cho ngày giờ lịch, và `createdAt` dạng `YYYY-MM-DD HH24:MI`, không phải ISO `+07:00`. | Không sửa câu select lịch để đổi hợp đồng HT-API. Không dùng dạng `createdAt` đó cho `recordedAt` của chờ. | `appointmentRepository.js` hàm `appointmentSelect`. `api.md`. Nguyên tắc I. |
| Ngữ cảnh T02 và T05 | `listEntriesForRead`, `listOffersForRead`, `listMessagesForRead`, `updateOfferIfOpen`. | Gọi. | Ngữ cảnh T02 mục Người chốt. |

## Quy ước và ràng buộc áp vào T06

| Thông tin | Liên quan tới T06 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc II | Không cron, không `setInterval`. | Không thêm. | Nguyên tắc II. SR11. |
| Nguyên tắc III | Bản đọc ở service. Route T14 chỉ gọi. | Áp vào. | Nguyên tắc III. |
| Nguyên tắc I | Không nhét dòng chờ vào HT-API-13 hay HT-API-14. | Không sửa hai API lịch. | Impact-analysis hàng US-03 và US-09. |
| Nguyên tắc VIII | Không thêm test. Ca xem là T25 và T26. Ca quá hạn là T30. | Không thêm. | Task-plan. |
| Không lộ số điện thoại | Không đưa `patientPhone` vào bản đọc. | Bỏ trước khi trả. | SR10. `api.md`. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T06: T05. T07, T08, T09, T10, T14 gọi phép so hoặc bản đọc và không thuộc phần viết của các task đó ở file này.

Rủi ro đã có: không có request thì đề xuất quá hạn vẫn `open` và người kế chưa được mời. T06 không thêm việc nền. Căn cứ: SR11.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | Định dạng làm trong SQL của T02, cùng kiểu `to_char` của `appointmentSelect`. `recordedAt`, `expiresAt` và `createdAt` là `to_char(cột at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') \|\| '+07:00'`. `node-pg` không được để `JSON` đổi mốc đó thành đuôi `Z`. Service không định dạng lại. `createdAt` dùng cùng dạng vì cùng là `timestamptz` của hợp đồng mới. `date`, `startTime`, `endTime` không đi qua múi giờ. |
| 2 | Tên lấy từ `listEntriesForRead` và `listOffersForRead`: `patients.name`, `doctors.name`, `specializations.name`. Không có bác sĩ hoặc chuyên khoa thì tên là null, không bịa tên. Không thêm câu join khác. Bản bệnh nhân bỏ `patientMessageStatus` trước khi trả. Bản nhân viên giữ trường đó. `priority` null trả `null`, không ghi đè thành `normal`. |

Phép so hạn dùng cùng hàm giờ của T05. Đề xuất `open` nào có mốc tuyệt đối nhỏ hơn thời điểm hiện tại thì `updateOfferIfOpen` sang `expired` với `closed_reason` null. Đúng bằng mốc thì không gọi update. Update không trả dòng thì dừng, không gọi phép chọn của lượt đó. Không dùng `now()` của PostgreSQL trong câu update.
