Trạng thái: Nháp

# Quản lý linh hoạt danh sách chờ — Các phương án

> **Bước:** B2 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Vai:** Người thiết kế. Chưa chọn phương án.
> **Nguồn đã đọc:** `impact-analysis.md` (Đã chốt), `prioritized-backlog.md` (Must = US-01 … US-11), `user-stories.md`, `acceptance-criteria.md`, `business-rules.md`, `requirement-review.md` (quyết định đã nhận), `10-nguyen-tac-va-rang-buoc.md`, `01-pham-vi-va-boi-canh.md`, `06-thanh-phan-va-luong.md`
> File này đề xuất đúng ba chỗ đặt trách nhiệm. Không chọn phương án. Không thêm story, quy tắc, hay tiêu chí.

## Biên dùng để so ba hướng

Biên hệ thống đang chạy, lấy từ CTX-HT-01 và CTX-HT-06: một tiến trình Express (`server.js`), PostgreSQL 16 trong cùng `docker compose`, giao diện tĩnh trong `public/`. Luồng đi route → service → repository. Service không gọi service. Bốn route chỉ đọc gọi thẳng repository. Không có tiến trình thứ hai, không có cron, hàng đợi, hay `setInterval`.

Luật chờ chưa có chủ. `appointmentService` đang giữ đặt, hủy, xác nhận và giao dịch khóa dòng slot. `slotService` đang giữ thêm slot, sửa slot, chặn và mở chặn, và không mở giao dịch.

Ba phương án dưới đây khác nhau ở thành phần nào giữ luật dòng chờ, chọn người, đề xuất, hạn và tin. Cả ba đều đọc cùng tập Must. US-12 … US-16 nằm ngoài tập đó và không được thiết kế thêm ở bước này.

Điều mọi phương án đều vấp nếu sửa 16 endpoint đang chạy: nguyên tắc I giữ nguyên request, response và mã lỗi; 14 test trong `tests/api.test.js` phải xanh. B1 đã ghi va chạm này với AC-10.1, AC-11.3, RV02 và HT-API-07, HT-API-08, HT-API-09, HT-API-12. Sửa bốn route chỉ đọc (HT-API-05, HT-API-06, HT-API-07, HT-API-08) còn đụng WL-BR-39 và nguyên tắc III.

## Phương án 1 — Trách nhiệm nằm trong service lịch hẹn đang có

### Ý tưởng

`appointmentService` (HT-CMP-14) là một chủ cho cả lịch hẹn đang chạy và luật chờ. Hủy thành công, chọn người, tạo đề xuất, chấp nhận, từ chối, gỡ dòng và so hạn đều là việc của service này. Không có service thứ hai.

Phần «tái sử dụng tối đa» theo nghĩa sửa luôn đường giờ trống và đường đặt thường để giấu suất đang mời là hướng tự nhiên của việc nhét luật vào đúng chỗ đang phục vụ hai danh sách đó. Phần đó bị cấm. Mục dưới ghi rõ điều cấm. Phần còn lại của phương án — chủ vẫn là `appointmentService`, 16 endpoint giữ nguyên — là phần được mô tả để nối vào luồng.

### Điều bị cấm trong hướng tái sử dụng này

Nguyên tắc I cấm sửa request, response và mã lỗi của HT-API-01 … HT-API-16.

- Sửa `slotRepository.listAvailable` và `listAvailableByDoctor` để loại suất có đề xuất chưa kết thúc làm đổi response của HT-API-07 và HT-API-08. Hai route này gọi thẳng repository. Đưa luật «đang có đề xuất» vào repository, hoặc đổi route sang service rồi đổi danh sách trả về, đều đụng nguyên tắc I, nguyên tắc III và WL-BR-39.
- Thêm điều kiện từ chối trong `bookAppointment` khi slot vẫn `available`, để trả 409 «Khung giờ đã được đặt», làm đổi kết quả của HT-API-12. RV02 muốn đúng câu 409 đang có. B1 ghi đây là va chạm, không phải việc được làm trên endpoint đó.
- Thêm ghi chú của US-11 vào HT-API-09 làm đổi response của `GET /api/slots`.
- Thêm giá trị mới cho `slots.status` để «giữ» suất đang mời đụng CHECK hiện có và RV02: hủy vẫn để slot `available`.

Phương án 1 không làm bốn việc trên.

### Phần dùng lại

- Cửa `demoAuth`, `requireRole`, mẫu kiểm chủ trong `cancelAppointment`.
- Giao dịch `begin → khóa dòng → ghi → commit / rollback` của `bookAppointment` và `cancelAppointment`.
- `appointmentRepository.create`, `findForUpdate`, `updateStatus`; `slotRepository.findForUpdate`, `updateStatus`; chỉ mục `one_active_appointment_per_slot`.
- `patients`, `doctors`, `specializations` để biết đích và người được mời. Hồ sơ bệnh nhân không nhận mức ưu tiên.
- `confirmAppointment` và HT-API-15: lịch tạo bởi chấp nhận ở trạng thái `booked` đi vào đường xác nhận đang có.
- `slotService.createSlot` và `updateSlot`: không gắn luật chọn người. Thêm slot và mở chặn không kích hoạt danh sách chờ.
- Khung giao diện `patient.js`, `staff.js`, `api.js`, sự kiện `medbook:reload`. Màn giờ trống và màn lịch làm việc vẫn vẽ đúng danh sách API cũ trả về.

### Phần mở rộng hoặc thêm mới

- Mở rộng `appointmentService` bằng các hàm mới: ghi dòng chờ, gỡ dòng, gán mức, xem dòng và đề xuất, chấp nhận, từ chối, và chọn một người sau hủy thành công. Luật WL-BR nằm trong các hàm này.
- Repository mới cho dòng chờ, đề xuất và tin. Service này gọi xuống repository, không gọi service khác. `slotService` không nhận luật chờ.
- Route mới, mỏng, mỗi route gọi một hàm của `appointmentService`. Route hủy và route đặt giữ nguyên một lời gọi hiện có.
- Vùng xem mới trên màn bệnh nhân và màn nhân viên, gọi các route mới. Tin là bản ghi do service ghi, tách khỏi đề xuất.
- `migrate.js` thêm bảng và chỉ mục. `seed.js` không ghi đè lịch mẫu và không ghi đè dòng chờ do người dùng tạo.

### Cách nối vào luồng đang chạy

Đường hủy F-2 giữ nguyên đến lúc `commit`: khóa dòng lịch, kiểm quyền và trạng thái, lịch sang `cancelled`, slot sang `available`. Response HT-API-16 vẫn là lịch đã hủy, đọc sau commit. Mã 404, 409, 403 giữ nguyên, và khi các mã đó xảy ra thì không chọn người.

Sau commit của lần hủy thành công, vẫn trong `cancelAppointment` và trước khi trả response, service mở một giao dịch thứ hai: khóa lại dòng slot, đọc đích và các dòng chờ, tạo đúng một đề xuất nếu suất còn đủ 30 phút và còn người hợp lệ, ghi một tin cho bệnh nhân được mời và một tin cho nhân viên. Hết người, dưới 30 phút, giờ không hợp lệ, hoặc hình thức không thuộc trực tiếp và online: không tạo đề xuất, ghi chú cho nhân viên nằm ở dữ liệu mới.

Chấp nhận và từ chối là hàm mới của cùng service. Chấp nhận khóa dòng slot, tạo lịch `booked` bằng `appointmentRepository.create`, hình thức lấy đúng giá trị trên đề xuất, rồi gỡ đúng dòng chờ. Hàm này không đi qua `bookAppointment`, nên không áp quy tắc «mọi type khác `online` thành `in_person`».

So hạn chạy ở đầu các hàm mới có đụng đề xuất hoặc suất đang mời: bệnh nhân mở chỗ của mình, bệnh nhân gửi phản hồi, nhân viên xem đề xuất. Qua hạn thì đề xuất thành quá hạn và, nếu còn đủ 30 phút, mời người kế trong chính request đó. Không có request thì chuỗi đứng.

Gỡ đúng dòng đang giữ đề xuất chưa kết thúc: đóng đề xuất trong hàm gỡ, không tính là từ chối, không tạo lịch, rồi xét người kế nếu slot còn trống và còn ít nhất 30 phút.

### Thay đổi hợp đồng hoặc dữ liệu

Hợp đồng HT-API-01 … HT-API-16 giữ nguyên request, response và mã lỗi.

Thêm bảng cho ba thứ nguồn đã đòi và hiện chưa có: dòng chờ (một bệnh nhân, đúng một đích, mức, mốc ghi nhận), đề xuất (nội dung WL-BR-18, hạn, kết cục), tin (bản ghi tách khỏi đề xuất, có trạng thái chưa tới). Chỉ mục duy nhất cho các ràng buộc sống còn đã có trong luật và trong RV13: một bệnh nhân một đích còn hiệu lực; một bệnh nhân một đề xuất chưa kết thúc; một suất một đề xuất chưa kết thúc. `slots.status` vẫn chỉ `available` và `booked`. Cột ngày và giờ của slot giữ kiểu hiện tại và được đọc là giờ tường Việt Nam; phép so 30 phút và 15 phút đổi giờ hiện tại sang UTC+7, không cộng 7 giờ vào cột slot.

API mới không trả số điện thoại và không trả mật khẩu. Lỗi mới bằng tiếng Việt, không lộ SQL. Vi phạm chỉ mục duy nhất được service bắt trước khi tới middleware lỗi chung.

### Story và tiêu chí

| Story | Chỗ phương án này đáp | Tiêu chí |
| --- | --- | --- |
| US-01, US-06 | Hàm ghi trên `appointmentService`. Bệnh nhân chỉ ghi cho mình, mức Thường. Nhân viên ghi giúp, phiếu không kèm mức thì lưu Thường. Trùng đích bị từ chối, mốc cũ giữ. Hai ghi cùng lúc: chỉ mục duy nhất để một lần thành. | AC-01.1 … AC-01.6; AC-06.1 … AC-06.5 |
| US-02, US-07 | Hàm gỡ. Bệnh nhân chỉ gỡ dòng của mình. Nhân viên gỡ mọi dòng. Đúng dòng đang giữ đề xuất thì đóng đề xuất và xét người kế trong cùng service. | AC-02.1 … AC-02.3; AC-07.1 … AC-07.3 |
| US-08 | Mức nằm trên dòng chờ. Chỉ nhân viên gán Khẩn, Ưu tiên, Thường. Lần chọn sau hủy đọc mức đó. | AC-08.1 … AC-08.3 |
| US-03, US-09 | Route đọc mới. Bệnh nhân thấy dòng, đề xuất, hạn và kết cục của mình. Nhân viên thấy mọi dòng và mọi đề xuất. Tin chưa tới không đổi hạn. So hạn khi mở các chỗ này. | AC-03.1 … AC-03.5; AC-09.1 … AC-09.4 |
| US-04, US-05 | Hàm chấp nhận và từ chối. Tạo lịch dùng cùng repository và cùng kiểu khóa dòng với đường đặt. Từ chối giữ dòng chờ và không mời lại đúng suất. | AC-04.1 … AC-04.9; AC-05.1 … AC-05.4 |
| US-10 | Chọn người nằm trong request hủy thành công, không cần nút mời. Thứ tự khớp đích, mức, phút chờ, mốc ghi, mã bệnh nhân. Các nhánh không gửi (dưới 30 phút, giờ ngược hoặc chồng, hình thức lạ, trùng giờ, đang giữ đề xuất khác) nằm trong hàm chọn. | AC-10.1 … AC-10.16, AC-10.18, trừ vế «không hiện giờ trống» và «không đặt được» của AC-10.1 |
| US-10, vế suất đang mời | HT-API-07, HT-API-08 và HT-API-12 giữ nguyên, nên suất `available` vẫn hiện và vẫn đặt được. AC-10.17 là nhánh còn chạy được trên đường đặt cũ: đặt thường thành công thì đóng đề xuất, không tạo thêm lịch, không mời tiếp. Vế 409 của RV02 không làm, vì bị cấm ở trên. | AC-10.17 đáp trên đường đặt vẫn lọt. AC-10.1 và AC-11.3 không đáp ở hai danh sách giờ trống đang có |
| US-11 | Ghi chú «không có người chờ phù hợp», «đã xét hết danh sách, không ai nhận», và câu dưới 30 phút nằm ở dữ liệu service này trả trên route mới. Hai câu đầu không hiện khi còn đề xuất chưa kết thúc. HT-API-09 không có ghi chú. | AC-11.1, AC-11.2 trên chỗ xem mới. AC-11.3 không đáp trên danh sách giờ trống đang có |
| US-10, cửa không kích hoạt | `createSlot` và mở chặn không gọi hàm chọn. Hủy không thành công không mở giao dịch thứ hai. | AC-10.8, AC-10.9 |

### Ưu điểm

Một service giữ hủy, chọn người và tạo lịch khi chấp nhận. WL-BR-01 xảy ra trong cùng request với HT-API-16, sau khi hủy đã commit thành công, nên lệnh hủy qua API vẫn chọn người khi response sắp trả về. Nguyên tắc III giữ được: không có lời gọi service sang service. Nguyên tắc VI có một chỗ đứng cho luật chờ và cho luật một slot một lịch đang hoạt động. Khóa dòng và chỉ mục duy nhất dùng lại mẫu đang bảo vệ HT-BR-07 và HT-BR-08.

### Hạn chế

Suất đang có đề xuất chưa kết thúc vẫn có mặt trong HT-API-07 và HT-API-08, vẫn bấm được ở `patient.js`, và HT-API-12 vẫn trả 201 khi slot còn `available`. Nhân viên vẫn thấy «Chặn giờ» trên slot `available` ở màn lịch làm việc. Ghi chú US-11 không nằm trên HT-API-09. `appointmentService` ôm thêm toàn bộ luật chờ trong khi file này hiện chỉ giữ đặt, hủy và xác nhận. Route mới là cửa HTTP mới; chủ luật vẫn là service cũ.

### Rủi ro

Giao dịch chọn người nằm sau commit của hủy. Hủy đã thành công mà giao dịch sau lỗi thì response hủy có thể vẫn 200 trong khi chưa có đề xuất. Gộp hai việc vào một giao dịch thì lỗi lúc chọn làm rollback cả hủy và đổi kết quả HT-API-16. Hai bệnh nhân chấp nhận khi suất chưa có lịch đang hoạt động dựa vào khóa dòng và chỉ mục đang có; người ghi sau không có lịch. Nếu `bookAppointment` không biết đề xuất, AC-10.17 chỉ chạy khi hàm đặt được mở rộng bằng một ghi phụ sau khi đặt thành công, và ghi phụ đó không được đổi mã HTTP. Hai ghi cùng đích cùng lúc dựa vào chỉ mục; thiếu chỉ mục thì kiểm tra trong service không đủ theo nguyên tắc V.

### Giả định

Cần xác nhận: giao dịch thứ hai bên trong `cancelAppointment`, sau commit của hủy và trước response, có được tính là «hủy thành công thì hệ thống chọn người» của WL-BR-01 và AC-10.1 hay không.

Cần xác nhận: RV13 đòi tạo đề xuất và việc không cho đặt thường trong một giao dịch có khóa dòng slot. Nguyên tắc I cấm sửa điều kiện của HT-API-12. Phương án này khóa dòng slot lúc tạo đề xuất và không sửa HT-API-12. Chỗ hai câu đứng chung chưa có trong nguồn.

## Phương án 2 — Thêm service mới, vẫn trong tiến trình đang chạy

### Ý tưởng

Thêm `waitlistService` trong cùng tiến trình Express. Service này là chủ duy nhất của dòng chờ, chọn người, đề xuất, hạn và tin. `appointmentService` giữ nguyên hàm đang có và tiếp tục là chủ của HT-BR-05 … HT-BR-11 trên 16 endpoint. Hai service không gọi nhau.

### Điều hướng này không được làm

Nguyên tắc III: service không gọi service, route không chứa luật. ADR-006: mỗi route gọi đúng một hàm service. Vì vậy route hủy không gọi thêm `waitlistService`, và `cancelAppointment` không gọi `waitlistService`.

Nguyên tắc I và WL-BR-39 vẫn cấm sửa HT-API-07, HT-API-08, HT-API-09, HT-API-12 và bốn route chỉ đọc. Phương án này không sửa các hợp đồng đó. Việc giấu suất đang mời khỏi giờ trống đang có nằm ở mục cấm, giống phương án 1.

### Phần dùng lại

- `demoAuth`, `requireRole`, `errors.js`, `validate.js`.
- Đọc `patients`, `doctors`, `specializations`, `slots`, `appointments` qua repository đang có.
- `slotRepository.findForUpdate`, `updateStatus` và `appointmentRepository.create`, `findForUpdate` khi chấp nhận cần ghi lịch. Lời gọi này đi từ `waitlistService` xuống repository, không đi qua `appointmentService`.
- Chỉ mục `one_active_appointment_per_slot`.
- `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot` giữ nguyên thân hàm.
- Khung `public/`: `api.js`, `medbook:reload`, `escapeHtml`, hai view đang có.

### Phần mở rộng hoặc thêm mới

- `waitlistService`: ghi, gỡ, gán mức, xem, chọn một người, chấp nhận, từ chối, so hạn, ghi tin.
- Repository mới cho dòng chờ, đề xuất và tin.
- Route mới chỉ gọi `waitlistService`.
- Vùng xem mới trên màn bệnh nhân và màn nhân viên.
- Trong `patient.js` và `staff.js`, ngay sau lệnh hủy trả thành công, một lời gọi HTTP mới tới route của `waitlistService`, mang mã lịch vừa hủy. Đây là thành phần nối, không phải luật nằm trong route hủy.
- `migrate.js` thêm bảng và chỉ mục cùng loại với phương án 1. `seed.js` không ghi đè dữ liệu đã tạo.

Thành phần mới này chưa có trong hiện trạng. Lý do đặt thêm, trong đúng hướng «thêm trong biên»: nguyên tắc VI đòi một chủ cho luật chờ, và nguyên tắc III không cho `appointmentService` gọi một service khác. Tách chủ mà vẫn ở trong tiến trình thì luật chờ có file riêng, đường hủy cũ không bị mở rộng.

### Cách nối vào luồng đang chạy

`POST /api/appointments/:id/cancel` vẫn chỉ gọi `cancelAppointment` và vẫn trả đúng body lịch đã hủy. Hủy không thành công thì giao diện không gọi route chờ.

Khi hủy trả thành công, `patient.js` hoặc `staff.js` gọi route mới. `waitlistService` đọc lịch đó, chỉ tiếp tục khi trạng thái là `cancelled`, khóa dòng slot, rồi áp cùng các nhánh chọn người như WL-BR-02, WL-BR-12, WL-BR-13 và các ngoại lệ AC-10.10 … AC-10.16. Hết người hoặc không đủ 30 phút thì ghi chú nằm ở dữ liệu của service này.

So hạn, chấp nhận, từ chối và gỡ dòng đang giữ đề xuất là các request vào `waitlistService`. Chấp nhận tạo lịch `booked` và chuyển slot sang `booked` trong giao dịch của service này. Từ chối hoặc quá hạn thì mời người kế trong cùng request nếu còn đủ 30 phút.

Thêm slot và mở chặn không có lời gọi sang service mới. Đặt thường vẫn là `bookAppointment`. Service mới không sửa kết quả của lần đặt đó.

### Thay đổi hợp đồng hoặc dữ liệu

HT-API-01 … HT-API-16 giữ nguyên.

Thêm các hợp đồng HTTP mới cho ghi, gỡ, gán mức, xem, kích hoạt sau hủy, chấp nhận và từ chối. Dữ liệu mới cùng ba nhóm với phương án 1: dòng chờ, đề xuất, tin, và ba chỉ mục duy nhất tương ứng. Không thêm trạng thái slot. API mới không trả số điện thoại và mật khẩu. Lỗi mới bằng tiếng Việt, không lộ SQL.

Cột giờ slot vẫn là giờ tường Việt Nam. Phép so nằm trong `waitlistService`.

### Story và tiêu chí

| Story | Chỗ phương án này đáp | Tiêu chí |
| --- | --- | --- |
| US-01, US-06, US-08 | `waitlistService` ghi dòng và giữ mức. Quyền bệnh nhân và nhân viên nằm trong service này. | AC-01.1 … AC-01.6; AC-06.1 … AC-06.5; AC-08.1 … AC-08.3 |
| US-02, US-07 | Gỡ dòng trong service này. RV05: đóng đề xuất đang giữ và xét người kế nếu slot còn trống và còn ít nhất 30 phút. | AC-02.1 … AC-02.3; AC-07.1 … AC-07.3 |
| US-03, US-09 | Chỗ xem mới. So hạn khi bệnh nhân mở chỗ của mình và khi nhân viên xem đề xuất. Tin tách khỏi đề xuất. | AC-03.1 … AC-03.5; AC-09.1 … AC-09.4 |
| US-04, US-05 | Chấp nhận và từ chối trong `waitlistService`, ghi lịch qua repository. Hai lời chấp nhận dùng khóa dòng slot và chỉ mục một lịch đang hoạt động. | AC-04.1 … AC-04.9; AC-05.1 … AC-05.4 |
| US-10 | Lần chọn đầu chạy ở request mới do giao diện gọi sau hủy thành công, không có nút «mời». Hủy không thành thì không có request đó. Các nhánh loại người và ngưỡng 30 phút nằm trong service mới. | AC-10.2 … AC-10.16, AC-10.18. AC-10.1 đáp ở phần chọn đúng một người Khẩn khi request nối có chạy |
| US-10, US-11, suất đang mời | Danh sách giờ trống và đường đặt thường không đổi. Suất đang mời vẫn hiện và vẫn đặt được. Ghi chú hết người nằm ở chỗ xem mới, không nằm ở HT-API-09. | AC-11.1, AC-11.2 trên chỗ xem mới. AC-10.1 (vế giờ trống), AC-10.17 và AC-11.3 không đáp trên hợp đồng đang chạy |
| US-10, cửa không kích hoạt | `slotService` không gọi sang. Không có hook sau thêm slot hay mở chặn. | AC-10.8, AC-10.9 |

### Ưu điểm

`appointmentService` và 14 test của đường hủy, đặt, chặn giờ giữ nguyên thân. Luật chờ có một file service, đúng hướng nguyên tắc VI cho các mã WL-BR. So hạn vẫn là so trong request, đúng RV03 và WL-BR-19, không thêm tiến trình. Chấp nhận tạo lịch vẫn đi qua khóa dòng và repository đang có, trong một giao dịch do một service mở.

### Hạn chế

WL-BR-01 phụ thuộc lời gọi thứ hai từ `patient.js` và `staff.js`. Hủy bằng HT-API-16 mà không có lời gọi đó thì không có đề xuất. Route hủy không được gánh lời gọi này, vì mỗi route đang gọi một service và route không giữ luật. `waitlistService` và `appointmentService` cùng ghi `appointments` và `slots` mà không gọi nhau, nên HT-BR-06 và HT-BR-07 có hai nơi ghi. Suất đang mời vẫn nằm trong giờ trống đang có và vẫn đặt được bằng HT-API-12. AC-10.17 không tự chạy, vì `bookAppointment` không biết đề xuất và không được sửa để biết.

### Rủi ro

Lời gọi thứ hai thất bại, hoặc người dùng rời trang trước khi gọi, thì hủy đã xong và chuỗi chưa bắt đầu. Không có request thì chuỗi đứng, đúng RV03, và ở phương án này request bắt chuỗi không nằm trong lệnh hủy. Hai lời chấp nhận và một lần đặt thường cùng lúc có hai service cùng khóa slot; chỉ mục duy nhất vẫn chặn hai lịch đang hoạt động, nhưng đề xuất không được đóng theo AC-10.17 nếu đường đặt không đụng bảng đề xuất. Quyền sở hữu trên dòng chờ nằm ở service mới; một lỗ kiểm chủ ở service này không được cửa demo bù lại.

### Giả định

Cần xác nhận: lời gọi từ giao diện ngay sau HT-API-16 trả 200 có được tính là «khi hủy thành công thì hệ thống chọn người, không cần nhân viên bấm» của AC-10.1 và WL-BR-01 hay không.

Cần xác nhận: `waitlistService` ghi lịch và đổi `slots.status` qua repository, trong khi `appointmentService` vẫn là chỗ đang thực thi HT-BR-06 và HT-BR-07. Nguồn chưa chỉ một chủ duy nhất khi có hai service cùng ghi hai bảng đó.

## Phương án 3 — Tách chủ luật chờ ra ngoài tiến trình Express

### Ý tưởng

Một tiến trình khác, ngoài `server.js`, là chủ của chọn người, so hạn, chuyển đề xuất và ghi tin. Tiến trình đó đọc và ghi cùng PostgreSQL. Tiến trình Express giữ 16 endpoint và không chứa luật WL-BR. Giao diện MedBook vẫn là chỗ bệnh nhân và nhân viên đăng nhập để xem.

### Điều bị cấm

Hướng này bị cấm. File vẫn mô tả hướng, không dùng nó để đáp tiêu chí.

- CTX-HT-01 mục 4: hệ thống đang chạy không có tác vụ nền, không có `setInterval`, cron, hay hàng đợi.
- RV03, đã nhận: không thêm việc nền, không thêm thư viện. Phép so hạn chạy trong request. Không có request thì chuỗi đứng.
- WL-BR-19: hệ thống không có việc đếm giờ nền. Quá hạn là so thời điểm hiện tại với hạn đã ghi, trong request đụng đề xuất hoặc suất đang mời.
- Nguyên tắc II: runtime chỉ `express` và `pg`. Thư viện hàng đợi hoặc thư viện lập lịch là dependency mới.
- WL-BR-36: tin nằm trong MedBook sau khi đăng nhập. Không SMS, không email, không nối hệ thống bệnh viện bên ngoài. Một kênh thông báo ngoài ứng dụng bị cấm cùng hướng này.
- WL-BR-39: việc mới đi qua chỗ giữ luật trong ứng dụng, không đi thẳng như bốn endpoint chỉ đọc.

Cấm này đã có trong nguồn. Không mở lại thành câu hỏi.

### Phần dùng lại

Nếu hướng được phép chạy, phần dùng lại trong tiến trình Express là cả đường đang có: `appointmentService`, `slotService`, 16 endpoint, cửa demo, bảng `slots` và `appointments`, giao diện đăng nhập. Hủy vẫn chỉ hủy. Đặt thường vẫn chỉ đặt. Tiến trình ngoài đọc lịch `cancelled` và đọc slot, bệnh nhân, bác sĩ, chuyên khoa.

### Phần mở rộng hoặc thêm mới

- Một tiến trình mới, cùng PostgreSQL, quét lịch vừa hủy và đề xuất đã qua hạn, rồi ghi dòng đề xuất và tin.
- Bảng dòng chờ, đề xuất, tin cùng các chỉ mục duy nhất như hai phương án kia, vì ràng buộc sống còn vẫn cần một chỉ mục ở cơ sở dữ liệu.
- Một đường để giao diện MedBook đọc tin và gửi chấp nhận hoặc từ chối sang chủ mới. Đường đó không có trong 16 endpoint. Tiến trình Express hiện không gọi ra ngoài.

Thành phần ngoài này chưa có trong hiện trạng.

### Cách nối vào luồng đang chạy

F-2 kết thúc ở commit của `cancelAppointment`. Không có hook trong process Express. Tiến trình ngoài thấy lịch `cancelled` chưa gắn đề xuất, khóa dòng slot, và tạo một đề xuất nếu còn đủ 30 phút. Quá hạn được tiến trình đó ghi thành quá hạn rồi mời người kế, không cần bệnh nhân mở ứng dụng và không cần nhân viên xem đề xuất.

Chấp nhận, trong đúng hướng «chủ nằm ngoài», cũng do tiến trình đó ghi lịch `booked` và chuyển slot sang `booked`. Giao diện chỉ gửi lựa chọn của bệnh nhân ra chủ đó.

Thêm slot và mở chặn không phát sự kiện. Tiến trình ngoài không xử lý hai việc đó.

### Thay đổi hợp đồng hoặc dữ liệu

16 endpoint giữ nguyên nếu tiến trình Express không sửa. Dữ liệu mới vẫn là dòng chờ, đề xuất và tin trên PostgreSQL đang có.

Hợp đồng mới nằm giữa giao diện và tiến trình ngoài, hoặc giữa Express và tiến trình ngoài. Cả hai đường đều chưa có. Nguyên tắc II và RV03 cấm dựng đường đó bằng thư viện nền hoặc bằng việc nền.

`slots.status` không thêm giá trị. Hai nơi ghi lịch: `appointmentService` trong Express và tiến trình ngoài.

### Story và tiêu chí

Hướng này nhằm các story Must dưới đây. Vì điều cấm ở trên, các dòng này là việc hướng sẽ gánh nếu được phép, không phải năng lực đang có và không phải việc được đưa vào thiết kế chi tiết.

| Story | Việc chủ ngoài biên sẽ gánh | Tiêu chí |
| --- | --- | --- |
| US-01, US-02, US-06, US-07, US-08 | Ghi, gỡ, gán mức nếu các thao tác đó cũng chuyển ra chủ ngoài. Để chúng trong Express thì chủ luật bị chia đôi, không còn là hướng này. | AC-01.1 … AC-01.6; AC-02.1 … AC-02.3; AC-06.1 … AC-06.5; AC-07.1 … AC-07.3; AC-08.1 … AC-08.3 |
| US-03, US-09 | Bệnh nhân và nhân viên vẫn xem trong MedBook. Bản ghi do tiến trình ngoài ghi. Xem trong lúc chưa đăng nhập vẫn bị cửa demo chặn nếu đường xem còn ở Express. | AC-03.1 … AC-03.5; AC-09.1 … AC-09.4 |
| US-04, US-05 | Chấp nhận và từ chối tại tiến trình ngoài, tạo lịch bằng ghi trực tiếp vào `appointments` và `slots`. | AC-04.1 … AC-04.9; AC-05.1 … AC-05.4 |
| US-10 | Chọn người và mời người kế chạy khi tiến trình ngoài quét, không cần request của bệnh nhân hay nhân viên. | AC-10.1 … AC-10.16, AC-10.18 về phần chọn người. Cách so hạn này ngược RV03 và WL-BR-19, nên không được dùng để đáp AC-10.5 |
| US-11 | Ghi chú hết người do tiến trình ngoài ghi. Danh sách giờ trống trong Express vẫn trả slot `available`. | AC-11.1, AC-11.2 nếu chỗ xem đọc được ghi chú đó. AC-11.3 và vế giờ trống của AC-10.1 không đáp trên HT-API-07 và HT-API-08 |

### Ưu điểm

`appointmentService` và mọi route đang chạy giữ nguyên từng dòng. Quá hạn và lần mời kế vẫn được ghi dù không ai mở MedBook. Luật chờ không nằm trong file service lịch hẹn và không nằm trong route.

### Hạn chế

Điều cấm ở đầu phương án chặn việc dựng tiến trình này. AC-10.5 đã chốt phép so nằm trong request; quét nền không phải cách đáp tiêu chí đó. Tin ngoài MedBook bị WL-BR-36 cấm. Suất đang mời vẫn `available` trên API giờ trống, vì tiến trình ngoài không được sửa response của HT-API-07 và HT-API-08. Giao diện hiện chỉ biết một gốc API của Express; chưa có hợp đồng tới tiến trình khác.

### Rủi ro

Hai tiến trình cùng khóa `slots` và cùng ghi `appointments`. Chỉ mục một lịch đang hoạt động vẫn chặn hai lịch, nhưng thứ tự khóa của F-1 và F-2 không còn nằm trong một service. Một đề xuất có thể xuất hiện khi bệnh nhân chưa đăng nhập, rồi hạn 15 phút trôi trước lần mở ứng dụng. Nạp Docker hiện là ứng dụng và PostgreSQL; thêm tiến trình đổi cách chạy mà nguyên tắc II không cho tự quyết ở một phần việc. Lỗi SQL của tiến trình ngoài nằm ngoài middleware tiếng Việt của `server.js`.

### Giả định

Không có giả định để mở. Nguồn đã cấm tác vụ nền, đã cấm thư viện runtime mới, và đã chốt so hạn trong request. Không ghi `Cần xác nhận` cho việc nới các điều đó.

## Phạm vi file này

Ba chỗ đặt trách nhiệm: `appointmentService` đang có; `waitlistService` mới trong cùng tiến trình; một tiến trình ngoài tiến trình Express. Phương án 3 bị cấm và vẫn được ghi. Chưa có phương án được chọn. Chưa có hợp đồng mới viết chi tiết, chưa có blueprint, chưa có điểm chấm.
