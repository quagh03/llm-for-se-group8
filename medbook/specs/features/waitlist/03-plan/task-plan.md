Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Chia task

> **Bước:** C1 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người dẫn kỹ thuật. Chưa viết mã.
> **Nguồn:** hồ sơ yêu cầu đã chốt, `decision.md`, `blueprint.md`, `api.md`, `traceability.md` (mục Người quyết), `security-reliability-review.md` (SR01, SR04, SR07 đã có dấu), `10-nguyen-tac-va-rang-buoc.md`

Phạm vi bản này là US-01 … US-11. Lời ở mục Người quyết của `traceability.md` là lời để hiện thực. `blueprint.md` và `api.md` còn chữ `Cần xác nhận` ở các chỗ cũ; task lấy lời đã chốt, không mở lại câu đó.

Thứ tự lớp: dữ liệu và chỗ lưu (T01, T02), luật trong `waitlistService` (T03 … T09), chỗ nối với lịch đã hủy ở service (T10), hợp đồng (T11 … T16), giao diện (T17, T18), rồi lời gọi kích hoạt trong hai hàm hủy đang chạy (T19). T19 đứng sau hợp đồng kích hoạt vì nó gọi route đó. Phụ thuộc dưới đây không thành vòng.

Task T01 … T19 chỉ hiện thực. Ca kiểm nằm ở T20 … T34. Mỗi tiêu chí Must có ít nhất một task trong nhóm đó.

## Ngoài task

US-12, US-13, US-14, US-15, US-16 không có task hiện thực và không có hợp đồng mới. AC-12.7 trùng cửa 403 của AC-04.9; T27 phủ cửa đó khi kiểm AC-04.9.

Vế «suất đang mời không hiện giờ trống và không đặt được» của AC-10.1, cả AC-10.17, vế cùng nghĩa của AC-11.3, và WL-BR-28 không có task sửa `bookAppointment`, `listAvailable`, HT-API-07, HT-API-08, HT-API-09 hay HT-API-12. T33 kiểm đúng đánh đổi đã nhận: các hợp đồng đó giữ nguyên.

Không có request ghi `not_delivered`. Không có hợp đồng gửi lại. `seed.js` không được thêm câu ghi vào ba bảng mới. `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot` giữ nguyên thân. Không thêm thư viện runtime.

## Bảng

| ID | Việc | Ưu tiên | Phức tạp | Phụ thuộc | Người chọn |
| --- | --- | --- | --- | --- | --- |
| T01 | Ba bảng và bốn chỉ mục | Cao | Vừa | — | |
| T02 | Repository SQL tham số hóa | Cao | Vừa | T01 | |
| T03 | Luật ghi dòng chờ | Cao | Vừa | T02 | |
| T04 | Luật gán mức | Cao | Thấp | T03 | |
| T05 | Luật phép chọn một người | Cao | Cao | T02 | |
| T06 | Luật so hạn và bản đọc | Cao | Vừa | T05 | |
| T07 | Luật gỡ dòng | Cao | Vừa | T03, T06 | |
| T08 | Luật chấp nhận | Cao | Cao | T05, T06 | |
| T09 | Luật từ chối | Cao | Vừa | T05, T06 | |
| T10 | Kích hoạt cho lịch đã hủy | Cao | Cao | T05, T06 | |
| T11 | Hợp đồng ghi dòng và gắn router | Cao | Vừa | T03 | |
| T12 | Hợp đồng gán mức | Cao | Thấp | T04, T11 | |
| T13 | Hợp đồng gỡ dòng | Cao | Vừa | T07, T11 | |
| T14 | Hợp đồng hai GET | Cao | Vừa | T06, T11 | |
| T15 | Hợp đồng kích hoạt | Cao | Vừa | T10, T11 | |
| T16 | Hợp đồng phản hồi | Cao | Vừa | T08, T09, T11 | |
| T17 | Vùng xem bệnh nhân | Cao | Vừa | T14, T16 | |
| T18 | Vùng xem nhân viên | Cao | Vừa | T12, T13, T14 | |
| T19 | Lời gọi kích hoạt sau hủy trên view | Cao | Vừa | T15 | |
| T20 | Kiểm thử bệnh nhân tự ghi | Cao | Vừa | T11 | |
| T21 | Kiểm thử nhân viên ghi giúp | Cao | Thấp | T11 | |
| T22 | Kiểm thử bệnh nhân gỡ | Cao | Vừa | T13 | |
| T23 | Kiểm thử nhân viên gỡ | Cao | Thấp | T13 | |
| T24 | Kiểm thử mức ưu tiên | Cao | Vừa | T12, T19 | |
| T25 | Kiểm thử bệnh nhân xem | Cao | Vừa | T14, T17 | |
| T26 | Kiểm thử nhân viên xem | Cao | Vừa | T14, T18 | |
| T27 | Kiểm thử chấp nhận | Cao | Cao | T14, T16 | |
| T28 | Kiểm thử từ chối | Cao | Vừa | T14, T16 | |
| T29 | Kiểm thử lượt mời đầu | Cao | Cao | T11, T12, T19 | |
| T30 | Kiểm thử quá hạn và sang người | Cao | Vừa | T13, T14, T15, T16 | |
| T31 | Kiểm thử không gửi đề xuất | Vừa | Vừa | T19 | |
| T32 | Kiểm thử bỏ người trong phép chọn | Vừa | Vừa | T11, T15 | |
| T33 | Kiểm thử đánh đổi suất đang mời | Vừa | Vừa | T15 | |
| T34 | Kiểm thử suất dành cho đặt thường | Cao | Thấp | T15, T18 | |

Ưu tiên Cao: task nằm trên vòng US-01 … US-11 hoặc là ca kiểm đường chính của vòng đó. Ưu tiên Vừa: ca kiểm các nhánh ngoại lệ và ca kiểm đánh đổi đã nhận.

---

## T01 — Ba bảng và bốn chỉ mục

| | |
| --- | --- |
| **Mục tiêu** | Thêm `waitlist_entries`, `waitlist_offers`, `waitlist_messages` và bốn chỉ mục duy nhất một phần vào `src/db/migrate.js`, bằng `create … if not exists`. Chạy migrate nhiều lần vẫn xong. Câu mới không ghi đè dòng người dùng đã tạo. |
| **Story và tiêu chí** | Chỗ lưu của US-01 … US-11. Chỉ mục một dòng `active` cho một bệnh nhân và một đích bảo vệ AC-01.5 và AC-06.4. `one_open_offer_per_patient` bảo vệ AC-10.15. `one_open_offer_per_slot` giữ một đề xuất `open` trên một suất. Cột và trạng thái lấy đúng blueprint mục 3, gồm `priority` không CHECK ba giá trị, `closed_reason` với sáu mã service sẽ ghi, `kind` gồm các mã blueprint đã liệt kê và thêm `past_start` theo câu 3 mục Người quyết. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Không đụng. |
| **Dịch vụ** | Không đụng. |
| **Dữ liệu** | `src/db/migrate.js`. `src/db/seed.js` giữ nguyên, không có câu ghi vào ba bảng mới. |
| **Phụ thuộc** | — |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T02 — Repository SQL tham số hóa

| | |
| --- | --- |
| **Mục tiêu** | Thêm `src/repositories/waitlistRepository.js`: câu đọc và câu ghi cho ba bảng, mọi giá trị đi qua `$1, $2, …`. Có câu cập nhật đề xuất `update … where id = $1 and status = 'open' returning id`. Repository không chọn mã HTTP và không quyết định ai được mời. |
| **Story và tiêu chí** | Chỗ SQL của mọi story Must. Câu cập nhật có điều kiện là nền của AC-04, AC-05, AC-10.5 và SR04. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Không đụng. |
| **Dịch vụ** | Không đụng. File này chỉ được service gọi. |
| **Dữ liệu** | Đọc và ghi ba bảng của T01. Đọc `patients`, `doctors`, `specializations`, `slots`, `appointments` qua repository đang có khi cần khóa hoặc tên. Không thêm cột vào bảng cũ. |
| **Phụ thuộc** | T01 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T03 — Luật ghi dòng chờ

| | |
| --- | --- |
| **Mục tiêu** | Trong `waitlistService`, một hàm ghi dòng cho bệnh nhân tự ghi và một lối cho nhân viên ghi giúp. Bệnh nhân chỉ tạo dòng của `req.user.patientId`. Đúng một đích. Mức lưu `normal` cả khi body có mức. `recorded_at` là lúc ghi. Dòng `removed` cùng đích không chặn dòng mới. Còn dòng `active` cùng bệnh nhân và cùng đích thì từ chối, `recorded_at` cũ giữ nguyên, kể cả hai request cùng lúc nhờ chỉ mục. Vi phạm chỉ mục trả câu tiếng Việt của hợp đồng, không trả câu PostgreSQL. |
| **Story và tiêu chí** | US-01, US-06. AC-01.1, AC-01.2, AC-01.3, AC-01.4, AC-01.5, AC-01.6, AC-06.1, AC-06.2, AC-06.3, AC-06.4, AC-06.5. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Hàm nhận dữ liệu đã tách khỏi request. Mã 400, 403, 404, 409 và câu lỗi đúng bảng `POST /api/waitlist-entries` trong `api.md`. Route gắn ở T11. |
| **Dịch vụ** | `src/services/waitlistService.js`. Không gọi service khác. |
| **Dữ liệu** | Ghi `waitlist_entries` qua T02. Đọc bệnh nhân, bác sĩ, chuyên khoa để biết đích có thật. |
| **Phụ thuộc** | T02 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T04 — Luật gán mức

| | |
| --- | --- |
| **Mục tiêu** | Nhân viên đổi `priority` của dòng `active` thành `urgent`, `high` hoặc `normal`. Không ghi người đổi và không đòi lý do. Bệnh nhân gọi thì từ chối, mức đang có giữ nguyên. Thiếu mức hoặc giá trị ngoài ba mã thì không ghi. Dòng `removed` không đổi mức. |
| **Story và tiêu chí** | US-08. AC-08.1 và AC-08.2 ở phần lưu mức. AC-08.3. Người nhận đề xuất đầu sau khi hủy nằm ở T05 và T24. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Câu lỗi đúng bảng `POST /api/waitlist-entries/:id/priority`. Route gắn ở T12. |
| **Dịch vụ** | `waitlistService`. |
| **Dữ liệu** | Cập nhật `waitlist_entries.priority`. Không thêm cột vào `patients`. |
| **Phụ thuộc** | T03 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Thấp |
| **Người chọn** | |

## T05 — Luật phép chọn một người

| | |
| --- | --- |
| **Mục tiêu** | Một hàm trong `waitlistService`. Mỗi lần gọi, trong giao dịch đã khóa slot theo thứ tự blueprint (slot, rồi lịch khi cần, rồi cập nhật đề xuất có điều kiện), tạo nhiều nhất một đề xuất `open`. |
| **Story và tiêu chí** | US-10, US-11. AC-10.3, AC-10.4, AC-10.7, AC-10.10, AC-10.11, AC-10.12, AC-10.13, AC-10.14, AC-10.15, AC-10.16, AC-10.18, AC-11.1, AC-11.2. Vế «không hiện giờ trống» của AC-10.1 không thuộc hàm này. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Hàm trả đề xuất hoặc một kind tin cho nhân viên. Kind và câu: `no_candidate`, `exhausted`, `under_30`, `invalid_type`, `invalid_slot`, `invalid_target` như `api.md`. Thêm `past_start` với câu «suất không được mời vì đã qua giờ bắt đầu» cho ngày trong quá khứ và đã qua giờ bắt đầu (Người quyết câu 3). Không dùng câu dưới 30 phút cho hai trường hợp đó. Không dùng hai câu của US-11 cho dưới 30 phút. |
| **Dịch vụ** | Phép chọn trong `waitlistService`. Khớp đích theo WL-BR-12. Thứ tự WL-BR-13. Thiếu mức coi là Thường. Mức ngoài ba giá trị thì bỏ qua dòng, lần chọn không dừng. Đang có đề xuất `open` khác thì bỏ qua. Trùng giờ thì bỏ qua và xét người kế. Chạm đúng một đầu không tính trùng và không tính chồng slot (Người quyết câu 2). Đang có lịch hoạt động trên đúng slot thì không tạo đề xuất, không lịch mới, không xét người kế, không tin `no_candidate`, không tin `exhausted` (Người quyết câu 1). So giờ theo RV12: giờ tường slot, giờ hiện tại đổi sang UTC+7, không cộng 7 giờ vào cột slot. Hạn là lúc tạo cộng 15 phút. |
| **Dữ liệu** | Đọc dòng `active`, lịch, slot. Ghi một đề xuất và tin `recorded` khi mời được. Tạo đề xuất không đổi `slots.status`. |
| **Phụ thuộc** | T02 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Cao |
| **Người chọn** | |

## T06 — Luật so hạn và bản đọc

| | |
| --- | --- |
| **Mục tiêu** | Tách phép so hạn để các hàm xem, phản hồi, gỡ và kích hoạt gọi trong cùng request. Đề xuất `open` mà thời điểm hiện tại lớn hơn `expires_at` thành `expired`, dòng chờ còn, rồi gọi phép chọn nếu lần gửi kế còn ít nhất 30 phút. Đúng bằng `expires_at` vẫn là `open`. Câu cập nhật không trả dòng thì dừng: không đề xuất kế, không lịch, không tin của lượt đó (SR04). |
| **Story và tiêu chí** | AC-10.5 ở phần so hạn. AC-03.1, AC-03.2, AC-03.3, AC-03.5 cho bản đọc của bệnh nhân. AC-09.1, AC-09.2, AC-09.4 và AC-11.3 ở phần tin cho bản đọc của nhân viên. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Bản đọc đúng `GET /api/my-waitlist` và `GET /api/waitlist`: bệnh nhân chỉ thấy phần của mình; nhân viên thấy mọi dòng `active`, mọi đề xuất, tin `staff`; suất còn đề xuất `open` thì không kèm `no_candidate` và `exhausted`; `patientMessageStatus` lấy từ tin bệnh nhân đã có. Không trả số điện thoại, mật khẩu. Route gắn ở T14. |
| **Dịch vụ** | `waitlistService`. Không có việc nền. Không có hàm ghi `not_delivered`. |
| **Dữ liệu** | Cập nhật đề xuất quá hạn. Đọc ba bảng. Tên bác sĩ và chuyên khoa trên đề xuất đọc bằng khóa ngoại lúc trả. Dòng chờ trả `doctorId` hoặc `specializationId`, không thêm trường tên đích. |
| **Phụ thuộc** | T05 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T07 — Luật gỡ dòng

| | |
| --- | --- |
| **Mục tiêu** | Bệnh nhân gỡ dòng của mình. Nhân viên gỡ mọi dòng. Dòng thành `removed`. Dòng đích khác giữ nguyên, kể cả `recorded_at`. Dòng đã `removed` thì không ghi thêm và không gọi phép chọn. |
| **Story và tiêu chí** | US-02, US-07. AC-02.1, AC-02.2, AC-02.3, AC-07.1, AC-07.2, AC-07.3. Hợp đồng còn đóng đề xuất `open` của dòng đó bằng `closed_reason` `entry_removed`, không tạo lịch, không tính là từ chối, rồi mời người kế khi slot còn `available` và còn ít nhất 30 phút. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Câu lỗi đúng bảng `POST /api/waitlist-entries/:id/remove`. Route gắn ở T13. |
| **Dịch vụ** | `waitlistService`, gọi phép chọn của T05 và so hạn của T06 trong cùng giao dịch. |
| **Dữ liệu** | Cập nhật dòng, đề xuất, và có thể ghi đề xuất kế cùng tin. |
| **Phụ thuộc** | T03, T06 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T08 — Luật chấp nhận

| | |
| --- | --- |
| **Mục tiêu** | Bệnh nhân đứng trên đề xuất chấp nhận khi còn trong hạn, kể cả đúng `expires_at`. Trong một giao dịch: khóa slot, khóa lịch đang hoạt động của bệnh nhân, cập nhật có điều kiện đề xuất `open`, ghi lịch `booked` với `type` đúng đề xuất, chuyển slot sang `booked`, gỡ đúng dòng đích, ghi một tin bệnh nhân và một tin nhân viên, rồi commit. Không đi qua `bookAppointment`. Không đổi hình thức lúc nhận. |
| **Story và tiêu chí** | US-04. AC-04.1, AC-04.2, AC-04.3, AC-04.4, AC-04.5, AC-04.6, AC-04.7, AC-04.8, AC-04.9. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Mã và câu đúng `POST /api/waitlist-offers/:id/respond` cho nhánh chấp nhận. Route gắn ở T16. Nhân viên gọi thì 403, không trả lời thay. |
| **Dịch vụ** | `waitlistService`. Gọi `appointmentRepository.create` và `slotRepository.updateStatus`. Không gọi `appointmentService`. Vi phạm `one_active_appointment_per_slot` thì rollback và trả «Suất đã có người nhận», không trả câu PostgreSQL. Sau rollback, giao dịch mới khóa đúng slot: nếu slot đã có lịch đang hoạt động thì đề xuất `open` thành `closed` với `not_valid`, không mời người kế, rồi 409 «Suất đã có người nhận» (SR01, Người quyết câu 6). Hai request chấp nhận cùng một đề xuất: lời ghi trước thành `accepted` và có lịch, lời sau 409 «Đề xuất đã kết thúc». Update không trả dòng thì không mời người kế (SR04). Mời người kế ở các nhánh AC-04.4 chỉ khi slot còn `available` và còn ít nhất 30 phút. |
| **Dữ liệu** | Ghi `appointments`, đổi `slots.status`, cập nhật đề xuất và dòng chờ, ghi tin. Thứ tự khóa như blueprint. Không sửa thứ tự khóa của `cancelAppointment`. |
| **Phụ thuộc** | T05, T06 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Cao |
| **Người chọn** | |

## T09 — Luật từ chối

| | |
| --- | --- |
| **Mục tiêu** | Bệnh nhân của đề xuất từ chối khi còn trong hạn, kể cả đúng `expires_at`. Đề xuất thành `declined`. Dòng chờ vẫn `active`. Không tạo lịch. Không cần lý do. Cùng request gọi phép chọn cho người kế khi còn người phù hợp và lần gửi còn ít nhất 30 phút. Dưới 30 phút thì không gửi. |
| **Story và tiêu chí** | US-05. AC-05.1, AC-05.2, AC-05.3, AC-05.4, AC-10.6. Response của người từ chối chỉ có đề xuất của chính họ. Người kế thấy đề xuất ở GET của mình. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Nhánh từ chối của `POST /api/waitlist-offers/:id/respond`. Từ chối khi không còn `open` thì 409 «Đề xuất đã kết thúc». Qua hạn trong request này thì đề xuất thành `expired`, lựa chọn không thành từ chối, 409 «Đề xuất đã kết thúc». |
| **Dịch vụ** | `waitlistService`, dùng T05 và T06. |
| **Dữ liệu** | Cập nhật đề xuất. Có thể ghi đề xuất kế và tin. Lịch đang có không đổi. |
| **Phụ thuộc** | T05, T06 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T10 — Kích hoạt cho lịch đã hủy

| | |
| --- | --- |
| **Mục tiêu** | Một hàm nhận mã lịch đã hủy, mở giao dịch, khóa slot rồi khóa dòng lịch, và chỉ chạy phép chọn khi lịch đang khóa là `cancelled` và chưa có đề xuất hoặc tin mang `source_appointment_id` đó. Đã có chuỗi thì trả trạng thái hiện có, không tạo đề xuất đầu và không ghi thêm tin. Chưa có thì gọi T05. Lịch `booked` hoặc `confirmed` thì không ghi. |
| **Story và tiêu chí** | US-10, US-11. AC-10.1 và AC-10.2 ở phần tạo một đề xuất sau hủy thành công. AC-10.8 ở phần không chạy khi hủy không thành. AC-11.1, AC-11.2 ở tin nhân viên. |
| **Giao diện** | Không đụng. View gọi ở T19. |
| **Hợp đồng** | Kết quả đúng các nhánh `POST /api/waitlist/activations`: bệnh nhân nhận `data.ok`, nhân viên nhận đề xuất hoặc kind tin. Lỗi nằm trên response của hàm này, không đổi mã và body HT-API-16 đã trả. Route gắn ở T15. |
| **Dịch vụ** | `waitlistService`. Không gọi `appointmentService`. Không sửa `cancelAppointment`. |
| **Dữ liệu** | Đọc lịch và slot. Ghi đề xuất và tin khi phép chọn tạo được. Gọi lại khi chưa có dòng nào mang mã lịch thì chạy phép chọn trên dữ liệu lúc gọi. |
| **Phụ thuộc** | T05, T06 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Cao |
| **Người chọn** | |

## T11 — Hợp đồng ghi dòng và gắn router

| | |
| --- | --- |
| **Mục tiêu** | Thêm `src/routes/waitlist.routes.js` với `POST /api/waitlist-entries`. Route đi qua `demoAuth`, gọi đúng một hàm của T03, không viết SQL và không chứa luật. Gắn `app.use("/api", waitlistRoutes)` trong `server.js` trước handler 404 của `/api`. Không sửa handler lỗi và không sửa ba router cũ. |
| **Story và tiêu chí** | US-01, US-06. AC-01.1 … AC-01.6, AC-06.1 … AC-06.5, AC-03.4 và AC-06.5 ở cửa 401 của `demoAuth`. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Đúng `POST /api/waitlist-entries` trong `api.md`. 201 bọc trong `data`. |
| **Dịch vụ** | Gọi hàm ghi của T03. |
| **Dữ liệu** | Không đụng trực tiếp. |
| **Phụ thuộc** | T03 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T12 — Hợp đồng gán mức

| | |
| --- | --- |
| **Mục tiêu** | Thêm `POST /api/waitlist-entries/:id/priority` vào router của T11. Một lời gọi tới hàm T04. `:id` không đọc ra số thì 404. |
| **Story và tiêu chí** | US-08. AC-08.1, AC-08.2, AC-08.3 ở cửa HTTP. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Đúng bảng priority trong `api.md`. |
| **Dịch vụ** | Gọi hàm gán mức. |
| **Dữ liệu** | Không đụng trực tiếp. |
| **Phụ thuộc** | T04, T11 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Thấp |
| **Người chọn** | |

## T13 — Hợp đồng gỡ dòng

| | |
| --- | --- |
| **Mục tiêu** | Thêm `POST /api/waitlist-entries/:id/remove`, body rỗng, một lời gọi tới hàm T07. |
| **Story và tiêu chí** | US-02, US-07. AC-02.1, AC-02.2, AC-02.3, AC-07.1, AC-07.2, AC-07.3. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Đúng bảng gỡ trong `api.md`, gồm nhánh đóng đề xuất và mời người kế. |
| **Dịch vụ** | Gọi hàm gỡ. |
| **Dữ liệu** | Không đụng trực tiếp. |
| **Phụ thuộc** | T07, T11 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T14 — Hợp đồng hai GET

| | |
| --- | --- |
| **Mục tiêu** | Thêm `GET /api/my-waitlist` và `GET /api/waitlist`. Mỗi route một lời gọi. Phép so hạn chạy trong service trước khi trả. |
| **Story và tiêu chí** | US-03, US-09, US-11. AC-03.1 … AC-03.5, AC-09.1 … AC-09.4, AC-11.3 ở phần không kèm hai câu US-11 khi suất còn đề xuất `open`. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Đúng hai GET trong `api.md`. Bệnh nhân gọi GET nhân viên thì 403. Nhân viên gọi GET của bệnh nhân thì 403. |
| **Dịch vụ** | Gọi bản đọc của T06. |
| **Dữ liệu** | Không đụng trực tiếp. |
| **Phụ thuộc** | T06, T11 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T15 — Hợp đồng kích hoạt

| | |
| --- | --- |
| **Mục tiêu** | Thêm `POST /api/waitlist/activations`. Route hủy không gọi route này. Một lời gọi tới hàm T10. |
| **Story và tiêu chí** | US-10, US-11. AC-10.1, AC-10.2 ở cửa HTTP. AC-10.8 khi lịch không ở `cancelled`. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Đúng bảng activations trong `api.md`, cộng kind `past_start` đã chốt ở câu 3. Response lỗi của route này không sửa response HT-API-16. |
| **Dịch vụ** | Gọi hàm kích hoạt. |
| **Dữ liệu** | Không đụng trực tiếp. |
| **Phụ thuộc** | T10, T11 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T16 — Hợp đồng phản hồi

| | |
| --- | --- |
| **Mục tiêu** | Thêm `POST /api/waitlist-offers/:id/respond`. Một lời gọi tới hàm chấp nhận hoặc từ chối. Route không suy ra lựa chọn khi `choice` thiếu hoặc lạ. |
| **Story và tiêu chí** | US-04, US-05. AC-04.1 … AC-04.9, AC-05.1 … AC-05.4, AC-04.6 và AC-12.4 ở nửa bệnh nhân. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Đúng bảng respond trong `api.md`. Chỉ `choice` «chấp nhận» hoặc «từ chối». |
| **Dịch vụ** | Gọi T08 hoặc T09. |
| **Dữ liệu** | Không đụng trực tiếp. |
| **Phụ thuộc** | T08, T09, T11 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T17 — Vùng xem bệnh nhân

| | |
| --- | --- |
| **Mục tiêu** | Thêm vùng trên `public/index.html` và hàm tải trong `public/js/views/patient.js`. Sau khi vào ứng dụng, `loadAfterLogin` trong `public/js/main.js` gọi hàm đó cho vai bệnh nhân. Vùng tự nghe `medbook:reload`. Handler reload đang có trong `main.js` giữ nguyên. |
| **Story và tiêu chí** | US-03. AC-03.1, AC-03.2, AC-03.3. Nút trên cùng vùng để bệnh nhân gọi các hợp đồng đã có: ghi một đích (US-01), gỡ dòng của mình (US-02), chấp nhận hoặc từ chối đề xuất đang mở (US-04, US-05). Không thêm route. |
| **Giao diện** | `public/index.html`, `public/js/views/patient.js`, một lời gọi trong nhánh bệnh nhân của `loadAfterLogin`. Dùng `public/js/api.js` và `escapeHtml`. Đích dòng chờ hiện bằng `doctorId` hoặc `specializationId` mà GET trả. Tên bác sĩ, chuyên khoa, ngày, giờ, hình thức và hạn hiện từ đề xuất. `closed` không hiện là từ chối. Câu trên vùng xem theo Người quyết câu 4: `not_valid` «không còn hiệu lực», `entry_removed` «dòng chờ đã được gỡ», `overlap` «trùng giờ với lịch đang có», `not_on_list` «không còn trong danh sách chờ», `slot_not_for_offer` «suất không còn dành cho đề xuất này», `already_on_slot` «đã có lịch trên suất này». Tin `not_delivered` không sinh thêm một dòng lỗi. |
| **Hợp đồng** | Gọi `GET /api/my-waitlist`, `POST /api/waitlist-entries`, `POST /api/waitlist-entries/:id/remove`, `POST /api/waitlist-offers/:id/respond`. |
| **Dịch vụ** | Không đụng. |
| **Dữ liệu** | Không đụng. |
| **Phụ thuộc** | T14, T16 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T18 — Vùng xem nhân viên

| | |
| --- | --- |
| **Mục tiêu** | Thêm vùng nhân viên trên `public/index.html` và hàm tải trong `public/js/views/staff.js`. `loadAfterLogin` gọi hàm đó cho vai nhân viên. Vùng tự nghe `medbook:reload`. |
| **Story và tiêu chí** | US-09, US-11. AC-09.1, AC-09.2, AC-11.1, AC-11.2, AC-11.3 ở phần ghi chú. Nút trên cùng vùng gọi hợp đồng đã có: ghi giúp (US-06), gỡ (US-07), gán mức (US-08). Không có nút trả lời thay, chỉ người, bỏ qua, dừng chuỗi, hay gửi lại. |
| **Giao diện** | `public/index.html`, `public/js/views/staff.js`, một lời gọi trong nhánh nhân viên của `loadAfterLogin`. Hiện mọi dòng `active`, mọi đề xuất, người đang được mời, và câu của kind `no_candidate`, `exhausted`, `under_30`, `past_start`, `invalid_type`, `invalid_slot`, `invalid_target`. `patientMessageStatus` `not_delivered` hiện là tin chưa tới. Năm câu `closed` cùng bản với T17. Không hiện số điện thoại. Ô ghi giúp gửi đúng body đã có `patientId` và một đích, không thêm API tìm bệnh nhân. |
| **Hợp đồng** | Gọi `GET /api/waitlist`, `POST /api/waitlist-entries`, `POST /api/waitlist-entries/:id/remove`, `POST /api/waitlist-entries/:id/priority`. |
| **Dịch vụ** | Không đụng. |
| **Dữ liệu** | Không đụng. |
| **Phụ thuộc** | T12, T13, T14 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T19 — Lời gọi kích hoạt sau hủy trên view

| | |
| --- | --- |
| **Mục tiêu** | Trong `cancelAppointment` của `patient.js` và của `staff.js`: sau khi `POST /api/appointments/:id/cancel` thành công và sau toast «Đã hủy lịch hẹn», trước `medbook:reload`, gọi `POST /api/waitlist/activations` với mã lịch vừa hủy. Lỗi của lời gọi này bị giữ trong hàm, toast riêng, rồi vẫn phát `medbook:reload`. Khi lời gọi lỗi, gọi lại đúng một lần. Lần gọi lại cũng lỗi thì giữ toast lỗi rồi phát reload. Không vòng lặp. |
| **Story và tiêu chí** | US-10. AC-10.1, AC-10.2 ở cửa view. AC-10.8: khi hủy trả 404, 409 hoặc 403 thì không toast thành công, không gọi kích hoạt, không phát reload. SR07. |
| **Giao diện** | Hai hàm `cancelAppointment`. Không sửa `confirmAppointment`. Không sửa HT-API-16. |
| **Hợp đồng** | Gọi route của T15. Không đổi request hủy. |
| **Dịch vụ** | Không đụng. |
| **Dữ liệu** | Không đụng. |
| **Phụ thuộc** | T15 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

---

## Task kiểm thử

Ca mới nằm trong file `tests/waitlist-*.test.js`. Lệnh `npm test` phải giữ xanh các ca đang có trong `tests/api.test.js`. Ca kiểm gọi HTTP và đọc kết quả nhìn được. Luồng đụng chỉ mục duy nhất có hai request cùng lúc, không khoanh bằng số giây. Không thêm thư viện kiểm thử.

Mỗi task dưới đây trỏ các tiêu chí nó phải chứng minh. Task hiện thực tương ứng đã bàn giao trước khi chọn task kiểm thử.

## T20 — Kiểm thử bệnh nhân tự ghi

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh bệnh nhân tạo được một dòng một đích, bị từ chối khi trùng hoặc khi ghi hộ, và hai request cùng lúc chỉ còn một dòng `active`. |
| **Story và tiêu chí** | US-01. AC-01.1, AC-01.2, AC-01.3, AC-01.4, AC-01.5, AC-01.6. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Gọi `POST /api/waitlist-entries` và cửa 401. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc dòng đã ghi. Ca đồng thời để chỉ mục của T01 từ chối lần thứ hai. |
| **Phụ thuộc** | T11 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T21 — Kiểm thử nhân viên ghi giúp

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh nhân viên ghi giúp một đích, mức lưu `normal`, và các lối từ chối của hợp đồng ghi. |
| **Story và tiêu chí** | US-06. AC-06.1, AC-06.2, AC-06.3, AC-06.4, AC-06.5. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Gọi `POST /api/waitlist-entries` với `patientId`. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc `priority` và `recorded_at`. |
| **Phụ thuộc** | T11 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Thấp |
| **Người chọn** | |

## T22 — Kiểm thử bệnh nhân gỡ

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh bệnh nhân gỡ dòng của mình, dòng kia còn, và gỡ dòng người khác bị từ chối. |
| **Story và tiêu chí** | US-02. AC-02.1, AC-02.2, AC-02.3. Thêm kết quả hợp đồng khi dòng đang giữ đề xuất `open`: đề xuất `closed` với `entry_removed`, không thành từ chối. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Gọi `POST /api/waitlist-entries/:id/remove`. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc trạng thái dòng và đề xuất. |
| **Phụ thuộc** | T13 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T23 — Kiểm thử nhân viên gỡ

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh nhân viên gỡ được dòng bệnh nhân tự ghi, và người không phải nhân viên không gỡ hộ được. |
| **Story và tiêu chí** | US-07. AC-07.1, AC-07.2, AC-07.3. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Gọi route gỡ. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc dòng còn lại. |
| **Phụ thuộc** | T13 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Thấp |
| **Người chọn** | |

## T24 — Kiểm thử mức ưu tiên

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh mức Khẩn được lưu và đứng trước Ưu tiên cùng Thường ở đề xuất đầu sau hủy. Đổi Khẩn xuống Thường thì lần chọn sau không còn coi dòng đó là Khẩn. Bệnh nhân không tự đặt Khẩn. |
| **Story và tiêu chí** | US-08. AC-08.1, AC-08.2, AC-08.3. |
| **Giao diện** | Đi qua nút hủy của T19 để mở lượt mời. |
| **Hợp đồng** | `POST /api/waitlist-entries/:id/priority`, rồi hủy và kích hoạt. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc `priority` và bệnh nhân trên đề xuất `open`. |
| **Phụ thuộc** | T12, T19 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T25 — Kiểm thử bệnh nhân xem

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh bệnh nhân thấy dòng, đề xuất, hạn và kết cục của mình, và không thấy phần của người khác. |
| **Story và tiêu chí** | US-03. AC-03.1, AC-03.2, AC-03.3, AC-03.4, AC-03.5. AC-03.2 cài sẵn tin `not_delivered` trên bản ghi. Không có request sản phẩm nào ghi trạng thái đó. Hạn trên đề xuất là hạn đã ghi. Vùng xem không thêm tin lỗi. |
| **Giao diện** | Đọc vùng T17 cho câu kết cục, gồm năm câu `closed` của Người quyết câu 4. |
| **Hợp đồng** | `GET /api/my-waitlist`, cửa 401 và 403. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Ca AC-03.2 ghi thẳng một dòng tin `not_delivered` để dựng Given. Ca khác chỉ đọc qua HTTP. |
| **Phụ thuộc** | T14, T17 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T26 — Kiểm thử nhân viên xem

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh nhân viên thấy mọi dòng và mọi đề xuất, gồm người đang được mời, và bệnh nhân không mở được GET này. |
| **Story và tiêu chí** | US-09. AC-09.1, AC-09.2, AC-09.3, AC-09.4. AC-09.2 chứng minh kết cục `accepted`, `declined`, `expired` và câu `closed` đã chốt. Không đòi kết cục thu hồi của US-15. |
| **Giao diện** | Đọc vùng T18. |
| **Hợp đồng** | `GET /api/waitlist`. Không có số điện thoại trong body. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc qua HTTP. |
| **Phụ thuộc** | T14, T18 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T27 — Kiểm thử chấp nhận

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh chấp nhận trong hạn tạo một lịch `booked`, đúng hình thức, slot `booked`, gỡ đúng dòng, và các lối từ chối không tạo lịch thứ hai. |
| **Story và tiêu chí** | US-04. AC-04.1, AC-04.2, AC-04.3, AC-04.4, AC-04.5, AC-04.6, AC-04.7, AC-04.8, AC-04.9. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | `POST /api/waitlist-offers/:id/respond` và `GET /api/my-waitlist` để thấy tin. AC-04.5 theo Người quyết câu 6: hai lời chấp nhận cùng một đề xuất `open`; và một lời chấp nhận chạy cùng HT-API-12 trên slot còn `available`. Không dựng hai đề xuất `open` trên một slot. AC-04.9 gồm nhân viên gọi respond và nhận 403. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc lịch, slot, dòng chờ, đề xuất. Ca đồng thời với chỉ mục `one_active_appointment_per_slot`. |
| **Phụ thuộc** | T14, T16 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Cao |
| **Người chọn** | |

## T28 — Kiểm thử từ chối

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh từ chối trong hạn giữ dòng chờ, không tạo lịch, và người kế chỉ được mời khi lần gửi còn ít nhất 30 phút. |
| **Story và tiêu chí** | US-05. AC-05.1, AC-05.2, AC-05.3, AC-05.4. Mốc 30 phút theo RV08 dù câu Then cũ của AC-05.1 chưa được viết lại. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Route phản hồi và GET của người kế. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc đề xuất `declined` và đề xuất kế nếu có. |
| **Phụ thuộc** | T14, T16 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T29 — Kiểm thử lượt mời đầu

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh hủy thành công qua view tạo đúng một đề xuất cho người đứng đầu, hạn 15 phút, hình thức của lịch vừa hủy, hai tin, dòng chờ chưa gỡ, slot vẫn `available`. |
| **Story và tiêu chí** | US-10. AC-10.1 ở các vế có bước trong blueprint. AC-10.2, AC-10.3, AC-10.4, AC-10.18. Vế giờ trống của AC-10.1 do T33 chứng minh theo đánh đổi đã nhận. |
| **Giao diện** | Bấm đường hủy của T19. |
| **Hợp đồng** | HT-API-16 giữ nguyên body lịch đã hủy, rồi `POST /api/waitlist/activations`. Bệnh nhân được mời đọc đề xuất bằng GET của mình. Bệnh nhân khác không có tin mời. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc một đề xuất `open`, `expires_at`, `type`, tin `invited`, slot `available`. |
| **Phụ thuộc** | T11, T12, T19 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Cao |
| **Người chọn** | |

## T30 — Kiểm thử quá hạn và sang người

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh quá hạn được nhận trong request đang đụng đề xuất, rồi mời người kế khi còn đủ 30 phút. Từ chối trong hạn cũng sang người kế trong cùng request. Không có ca nào dùng việc nền. |
| **Story và tiêu chí** | US-10. AC-10.5, AC-10.6. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | Kích hoạt, hai GET, phản hồi, và gỡ dòng đang giữ đề xuất. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đọc đề xuất `expired` hoặc `declined`, dòng chờ còn, và đề xuất mới nếu lần gửi còn đủ 30 phút. |
| **Phụ thuộc** | T13, T14, T15, T16 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T31 — Kiểm thử không gửi đề xuất

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh các lối không tạo đề xuất: dưới 30 phút, đã qua giờ bắt đầu, ngày trong quá khứ, hủy không thành, thêm slot, mở chặn, hình thức lạ, giờ ngược hoặc chồng giờ, đích không còn thật. |
| **Story và tiêu chí** | US-10. AC-10.7, AC-10.8, AC-10.9, AC-10.10, AC-10.11, AC-10.13. AC-10.7 gồm kind `past_start` và kind `under_30` đúng câu đã chốt. AC-10.11: hai suất chạm đúng một đầu không tính chồng. |
| **Giao diện** | AC-10.8 đi qua hai hàm hủy của T19 và kỳ vọng không có lời gọi kích hoạt. |
| **Hợp đồng** | HT-API-16 giữ 404, 409, 403. HT-API-10 và HT-API-11 giữ nguyên và không sinh đề xuất. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Không có đề xuất mới. Slot vẫn `available` ở các lối AC-10.7 và AC-10.10. Danh sách chờ không đổi ở AC-10.11. |
| **Phụ thuộc** | T19 |
| **Ưu tiên** | Vừa |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T32 — Kiểm thử bỏ người trong phép chọn

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh phép chọn bỏ dòng hỏng mức, bỏ người trùng giờ, bỏ người đang giữ đề xuất khác, và dừng khi người đó đã có lịch trên đúng slot. |
| **Story và tiêu chí** | US-10. AC-10.12, AC-10.14, AC-10.15, AC-10.16. AC-10.14: lịch kết thúc đúng giờ bắt đầu của suất thì không bị bỏ vì trùng giờ. AC-10.16: không đề xuất, không lịch mới, không tin `no_candidate`, không tin `exhausted`. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | `POST /api/waitlist/activations`. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Dòng mức lạ vẫn còn để sửa. Đề xuất cũ của suất khác giữ nguyên. Chỉ mục `one_open_offer_per_patient` còn hiệu lực. |
| **Phụ thuộc** | T11, T15 |
| **Ưu tiên** | Vừa |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T33 — Kiểm thử đánh đổi suất đang mời

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh đánh đổi đã nhận: suất có đề xuất `open` vẫn `available`, vẫn có trong danh sách giờ trống đang chạy, và HT-API-12 vẫn trả 201. Lần đặt đó không đóng đề xuất. |
| **Story và tiêu chí** | AC-10.17. Vế «không hiện giờ trống và không đặt được» của AC-10.1. Vế cùng nghĩa của AC-11.3. Kết quả kỳ vọng là hợp đồng cũ giữ nguyên, không phải Then viết ở tiêu chí gốc. |
| **Giao diện** | Không đụng. |
| **Hợp đồng** | HT-API-07, HT-API-08, HT-API-12. Không sửa các route đó trong ca này. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Đề xuất `open` còn sau 201 của đường đặt thường. |
| **Phụ thuộc** | T15 |
| **Ưu tiên** | Vừa |
| **Phức tạp** | Vừa |
| **Người chọn** | |

## T34 — Kiểm thử suất dành cho đặt thường

| | |
| --- | --- |
| **Mục tiêu** | Chứng minh nhân viên thấy đúng một trong hai câu khi chuỗi không tạo đề xuất, và không thấy hai câu đó khi suất còn đề xuất `open`. |
| **Story và tiêu chí** | US-11. AC-11.1, AC-11.2, AC-11.3 ở phần ghi chú. Bệnh nhân trong danh sách không có tin ở AC-11.1. |
| **Giao diện** | Đọc câu trên vùng T18. |
| **Hợp đồng** | `GET /api/waitlist` và response kích hoạt của nhân viên. Response kích hoạt của bệnh nhân chỉ có `ok` khi không có đề xuất cho chính họ. |
| **Dịch vụ** | Không sửa. |
| **Dữ liệu** | Tin `no_candidate` hoặc `exhausted`. Slot `available`. |
| **Phụ thuộc** | T15, T18 |
| **Ưu tiên** | Cao |
| **Phức tạp** | Thấp |
| **Người chọn** | |

---

## Phủ tiêu chí Must

| Tiêu chí | Task kiểm thử |
| --- | --- |
| AC-01.1, AC-01.2, AC-01.3, AC-01.4, AC-01.5, AC-01.6 | T20 |
| AC-02.1, AC-02.2, AC-02.3 | T22 |
| AC-03.1, AC-03.2, AC-03.3, AC-03.4, AC-03.5 | T25 |
| AC-04.1, AC-04.2, AC-04.3, AC-04.4, AC-04.5, AC-04.6, AC-04.7, AC-04.8, AC-04.9 | T27 |
| AC-05.1, AC-05.2, AC-05.3, AC-05.4 | T28 |
| AC-06.1, AC-06.2, AC-06.3, AC-06.4, AC-06.5 | T21 |
| AC-07.1, AC-07.2, AC-07.3 | T23 |
| AC-08.1, AC-08.2, AC-08.3 | T24 |
| AC-09.1, AC-09.2, AC-09.3, AC-09.4 | T26 |
| AC-10.1 | T29 cho các vế có bước. T33 cho vế giờ trống và chặn đặt |
| AC-10.2, AC-10.3, AC-10.4, AC-10.18 | T29 |
| AC-10.5, AC-10.6 | T30 |
| AC-10.7, AC-10.8, AC-10.9, AC-10.10, AC-10.11, AC-10.13 | T31 |
| AC-10.12, AC-10.14, AC-10.15, AC-10.16 | T32 |
| AC-10.17 | T33 |
| AC-11.1, AC-11.2 | T34 |
| AC-11.3 | T34 cho phần ghi chú. T33 cho vế giờ trống và chặn đặt |

Đủ AC-01.1 … AC-01.6, AC-02.1 … AC-02.3, AC-03.1 … AC-03.5, AC-04.1 … AC-04.9, AC-05.1 … AC-05.4, AC-06.1 … AC-06.5, AC-07.1 … AC-07.3, AC-08.1 … AC-08.3, AC-09.1 … AC-09.4, AC-10.1 … AC-10.18, AC-11.1 … AC-11.3.

## Đề xuất làm trước

Làm **T01** trước.

Ba bảng và bốn chỉ mục là chỗ mọi task sau đọc hoặc ghi. Nguyên tắc V đòi chỉ mục duy nhất có mặt trước khi service dựa vào kiểm tra của mình: một dòng `active` cho một đích, một đề xuất `open` cho một bệnh nhân, một đề xuất `open` cho một suất. Migrate phải chạy lại được và không đụng `seed.js`, nếu không các ca sau không có nền dữ liệu ổn định. Chưa có T01 thì T02 không có bảng để viết SQL, và chưa có task nào phía sau kiểm được.

## Người chọn

| ID task sẽ làm tiếp | |
| --- | --- |
| T01 | Người chọn, 2026-12-09. Làm ba bảng và bốn chỉ mục trước, đúng đề xuất ở mục trên. |
