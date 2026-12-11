Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Chấm phương án

> **Bước:** B3, lượt 1 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Vai:** Người thiết kế đánh giá. Khuyến nghị một phương án. Quyết định cuối nằm ở mục Người chọn.
> **Người chọn:** người dùng, 2026-12-08. Phương án 2. Lệch khuyến nghị lượt 1. Ma trận và điểm không đổi.
> **Nguồn đã đọc:** `alternatives.md` (Nháp), `impact-analysis.md` (Đã chốt), `prioritized-backlog.md`, `user-stories.md`, `acceptance-criteria.md`, `business-rules.md`, `requirement-review.md`, `10-nguyen-tac-va-rang-buoc.md`
> US-12 … US-16 nằm ngoài tập Must và không được chấm. Điểm là mức trên thang định nghĩa ở dưới, không phải số đo chạy từ hệ thống.

Ba chỗ đặt trách nhiệm giữ nguyên như B2. Phương án 1: luật chờ nằm trong `appointmentService`. Phương án 2: `waitlistService` mới, cùng tiến trình Express, không gọi sang `appointmentService`. Phương án 3: một tiến trình ngoài Express giữ luật chờ.

## Tiêu chí được chấm

Thang 1–5. Điểm cao hơn là hợp với tiêu chí đó hơn. Điểm có trọng số = điểm × trọng số. Tổng trọng số = 100. Trung bình có trọng số = tổng điểm có trọng số / 100.

Trọng số cân bản demo này: một tiến trình, `express` và `pg`, 16 endpoint và 14 test phải sống, tập việc là US-01 … US-11. Phương án phá một ràng buộc đã chốt không được điểm cao ở tiêu chí của ràng buộc đó.

| Mã | Tiêu chí | Trọng số | Mức 5 | Mức 1 | Vì sao trọng số này |
| --- | --- | --- | --- | --- | --- |
| C1 | Đáp ứng story Must | 25 | Đáp được các AC của US-01 … US-11 mà ràng buộc còn cho phép, và cửa «hủy thành công thì hệ thống chọn người» nằm trong lệnh hủy | Hướng bị cấm, hoặc cửa chọn người và phép so hạn lệch luật đã chốt | Tập bản này là US-01 … US-11. Thiếu cửa WL-BR-01 thì bản không làm được việc đã ưu tiên. |
| C2 | Mức đụng hệ thống đang chạy | 15 | Không sửa hàm, route hay giao diện của đường hủy, đặt và slot | Sửa hợp đồng đang chạy, hoặc thêm tiến trình làm đổi cách hệ thống khởi động | Nguyên tắc I. Chỗ sửa càng nằm trên hàm đang phục vụ endpoint cũ thì 14 test càng dễ vỡ. |
| C3 | Giữ hợp đồng | 20 | Request, response và mã lỗi của HT-API-01 … HT-API-16 giữ nguyên; mã mới không nằm trên đường trả response của các endpoint đó | Sửa request, response hoặc mã lỗi đang có | 14 test trong `tests/api.test.js` xanh là điều kiện xong việc. Hỏng hợp đồng đang chạy là hỏng buổi học. |
| C4 | Nhất quán dữ liệu khi có thao tác đồng thời | 15 | Một giao dịch, khóa dòng, chỉ mục duy nhất, một service ghi `slots` và `appointments`, đề xuất và việc giữ suất khỏi đặt thường cùng đóng | Đọc rồi ghi ngoài giao dịch, không chỉ mục, hai nơi ghi không có thứ tự khóa | Brief bắt buộc hai lời chấp nhận cùng lúc. Nguyên tắc V và RV04, RV13. |
| C5 | Quyền sở hữu | 10 | Mọi kiểm «dòng này có phải của người đang gọi» nằm trong đúng service giữ luật chờ, cùng kiểu kiểm chủ của hủy; route và header không quyết | Chủ luật nằm ngoài tầng service của ứng dụng, hoặc quyền dựa vào vai và header demo | Ràng buộc: quyền sở hữu dữ liệu nằm ở service. WL-BR-39: việc mới đi qua chỗ giữ luật. |
| C6 | Độ phức tạp với quy mô bản này | 10 | Thêm ít hàm trong tiến trình và tầng đang có, không tiến trình mới, không thư viện mới, không hop chỉ để kích hoạt | Thêm tiến trình, thư viện runtime, hoặc việc nền | Quy mô là một lệnh `docker compose`, không bước build, không cron. Nguyên tắc II. |
| C7 | Khả năng quay lại khi sai | 5 | Gỡ hành vi mới mà thân hàm hủy và đặt giữ nguyên từng dòng | Sai nằm trong giao dịch chung với hủy, hoặc một tiến trình ngoài đã ghi vào bảng dùng chung | Khi phương án sai, đường đặt và hủy đang dạy phải trở lại được. |

Mức giữa, dùng khi chấm:

- C1 mức 4: ghi, gỡ, xem, mức, chấp nhận, từ chối và lần chọn người nằm trong request hủy thành công. Mức 3: cùng các việc đó, lần chọn người là một lời gọi HTTP sau khi hủy đã trả về. Mức 2: đáp một phần, cửa kích hoạt lệch WL-BR-01.
- C2 mức 4: thân `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot` giữ nguyên; giao diện đang chạy gọi thêm sau hủy thành công. Mức 3: có sửa thân hàm đang phục vụ endpoint cũ, request và response của endpoint đó giữ nguyên. Mức 2: thêm tiến trình, cách chạy đổi, dòng Express giữ nguyên.
- C3 mức 4: 16 endpoint giữ nguyên hợp đồng, nhưng có mã mới trên đường trả response và lỗi của mã đó phải được giữ lại để không đổi mã HTTP.
- C4 mức 4: khóa dòng và chỉ mục đúng nguyên tắc V, một service ghi; còn khe sau commit của hủy và RV13 chưa đóng cùng đường đặt cũ. Mức 3: chỉ mục còn, hai request hoặc hai service cùng ghi slot và lịch. Mức 2: hai tiến trình cùng khóa và ghi; chỉ mục vẫn chặn hai lịch đang hoạt động.
- C5 mức 4: kiểm chủ nằm ở service mới, đúng tầng; mẫu kiểm chủ đang chạy nằm ở service kia và phải viết lại.
- C6 mức 4: một service đang có ôm thêm luật, vẫn một tiến trình. Mức 3: thêm một service và một hop HTTP sau hủy, vẫn một tiến trình.
- C7 mức 4: gỡ được bằng cách xóa một khối sau commit trong hàm đang có. Mức 3: lúc đang sai, response của endpoint cũ có thể đổi vì khối mới nằm trước lúc trả response. Mức 2: phải gỡ tiến trình và các dòng nó đã ghi vào bảng dùng chung.

## Tiêu chí không chấm

| Tiêu chí bỏ | Vì sao không áp vào bản này |
| --- | --- |
| Thông lượng, độ trễ, mở rộng ngang | Nguồn không có số đo tải hay ngưỡng. Hệ thống đang chạy là một tiến trình. Chấm mục này theo hướng «chịu thêm tiến trình» sẽ thưởng phương án 3, tức thưởng việc CTX-HT-01 và nguyên tắc II cấm. |
| Chi phí hạ tầng, quy mô đội | Nguồn không ghi ngân sách hay số người. |
| Độ mạnh của xác thực | Xác thực demo cố ý yếu cho cả ba phương án. Quyền sở hữu dữ liệu nằm ở C5. |
| SMS, email, nối hệ thống ngoài | WL-BR-36 cấm chung. Không phân biệt chỗ đặt trách nhiệm trong MedBook. |
| Độ phủ kiểm thử | Nguyên tắc VIII áp khi đã có thiết kế chi tiết và ca kiểm. Bước này chưa có ca để chấm. |
| Mức hoàn thiện giao diện ngoài tiêu chí Must | Cả hai phương án trong tiến trình đều thêm vùng xem mới. Nguồn không có thước đo giao diện riêng. |

## Ma trận

Không phương án nào được 5 ở C1. Vế «suất đang mời không hiện giờ trống và không đặt được» của AC-10.1, WL-BR-28 trên HT-API-07, HT-API-08 và HT-API-12, cùng AC-11.3 trên HT-API-09, bị nguyên tắc I chặn với cả ba. Hai phương án trong tiến trình cùng trượt các vế đó. Chênh C1 chỉ còn chỗ đặt cửa chọn người.

| Tiêu chí | Trọng số | Phương án 1 | Phương án 2 | Phương án 3 | 1 × trọng số | 2 × trọng số | 3 × trọng số |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 Đáp ứng story Must | 25 | 4 | 3 | 1 | 100 | 75 | 25 |
| C2 Mức đụng hệ thống đang chạy | 15 | 3 | 4 | 2 | 45 | 60 | 30 |
| C3 Giữ hợp đồng | 20 | 4 | 5 | 5 | 80 | 100 | 100 |
| C4 Nhất quán khi đồng thời | 15 | 4 | 3 | 2 | 60 | 45 | 30 |
| C5 Quyền sở hữu | 10 | 5 | 4 | 1 | 50 | 40 | 10 |
| C6 Độ phức tạp | 10 | 4 | 3 | 1 | 40 | 30 | 10 |
| C7 Quay lại khi sai | 5 | 3 | 5 | 2 | 15 | 25 | 10 |
| **Tổng** | **100** | **27** | **27** | **14** | **390** | **375** | **215** |
| **Trung bình có trọng số** |  |  |  |  | **3,90** | **3,75** | **2,15** |

Điểm 5 của phương án 3 ở C3 chỉ nghĩa là 16 endpoint không bị sửa. Các hàng phương án này phá ràng buộc đã chốt (C1, C5, C6) ở mức 1. Tổng 215 đứng cuối.

Điểm thô của phương án 1 và phương án 2 bằng nhau, cùng 27. Khoảng cách 15 điểm có trọng số do C1 và C4 nặng hơn C3 và C7.

## Căn cứ từng điểm

### C1 — Đáp ứng story Must

Phương án 1 được 4. US-01 … US-09 nằm trong các hàm mới của `appointmentService`. Lần chọn sau hủy thành công nằm trong `cancelAppointment`, sau commit, trước response, nên lệnh hủy qua API vẫn tới được chỗ chọn người. AC-10.8 và AC-10.9 giữ: thêm slot và mở chặn không gọi chọn người. Vế giờ trống của AC-10.1 và AC-11.3 trên danh sách đang có không đáp.

Phương án 2 được 3. Cùng các hàm ghi, gỡ, xem, chấp nhận, từ chối trong `waitlistService`. WL-BR-01 phụ thuộc lời gọi thứ hai từ `patient.js` và `staff.js` sau khi HT-API-16 trả thành công. Hủy bằng API mà không có lời gọi đó thì không có đề xuất. Route hủy không được gọi thêm service, vì nguyên tắc III và mỗi route đang gọi một hàm.

Phương án 3 được 1. Nguồn đã cấm tiến trình này: CTX-HT-01, RV03, WL-BR-19, nguyên tắc II, WL-BR-36. Quét nền để so hạn ngược RV03 và WL-BR-19, nên không được dùng để đáp AC-10.5.

### C2 — Mức đụng hệ thống đang chạy

Phương án 1 được 3. Route hủy vẫn một lời gọi. Thân `cancelAppointment` thêm giao dịch thứ hai trước khi trả response. `bookAppointment` và `slotService` giữ nguyên trong phần phương án đã mô tả.

Phương án 2 được 4. Thân `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot` giữ nguyên. Chỗ đụng đường đang chạy là lời gọi thêm trong `patient.js` và `staff.js` sau hủy thành công.

Phương án 3 được 2. Dòng Express giữ nguyên. Thêm tiến trình và đổi cách `docker compose` chạy. Đó là đụng biên hệ thống đang chạy.

### C3 — Giữ hợp đồng

Phương án 1 được 4. Hợp đồng HT-API-01 … HT-API-16 được giữ theo mô tả. Mã chọn người nằm trên đường trả response của HT-API-16. Lỗi giao dịch thứ hai phải được giữ trong hàm, để mã HTTP của lần hủy đã commit vẫn là mã đang có. Gộp hai việc vào một giao dịch thì lỗi lúc chọn làm rollback cả hủy.

Phương án 2 được 5. `POST /api/appointments/:id/cancel` vẫn chỉ gọi `cancelAppointment` và vẫn trả body lịch đã hủy. Hợp đồng mới là route thêm.

Phương án 3 được 5 ở hàng này vì 16 endpoint giữ nguyên nếu Express không sửa. Hợp đồng với tiến trình ngoài là đường nguồn cấm; điểm trừ nằm ở C1, C2 và C6.

### C4 — Nhất quán khi đồng thời

Phương án 1 được 4. Một service mở giao dịch, khóa dòng slot, dùng lại chỉ mục `one_active_appointment_per_slot` và thêm chỉ mục duy nhất cho một bệnh nhân một đích, một bệnh nhân một đề xuất chưa kết thúc, một suất một đề xuất chưa kết thúc. Hai lời chấp nhận đi theo RV04. Điểm dừng ở 4 vì hủy và việc tạo đề xuất là hai giao dịch: sau commit của hủy, trước khi đề xuất được ghi, slot đang `available`. RV13 đòi tạo đề xuất và việc không cho đặt thường trong một giao dịch có khóa dòng slot. Phương án này khóa dòng lúc tạo đề xuất và không sửa HT-API-12. Điểm 4 không tính việc mở rộng `bookAppointment` để đóng AC-10.17. Việc đó còn nằm ở mục rủi ro của B2.

Phương án 2 được 3. Cùng các chỉ mục và cùng kiểu khóa dòng lúc chấp nhận. Khoảng sau hủy rộng hơn, vì còn chờ một request khác. `waitlistService` và `appointmentService` cùng ghi `appointments` và `slots`. AC-10.17 không chạy: `bookAppointment` không biết đề xuất và không được sửa để biết. Chỉ mục một lịch đang hoạt động vẫn chặn hai lịch.

Phương án 3 được 2. Chỉ mục vẫn là lớp cuối cho hai lịch đang hoạt động. Hai tiến trình cùng khóa `slots` và cùng ghi `appointments`. Thứ tự khóa của đường đặt và đường hủy không còn nằm trong một service.

### C5 — Quyền sở hữu

Phương án 1 được 5. Bệnh nhân chỉ ghi và chỉ gỡ dòng của mình trong `appointmentService`, cùng chỗ đang giữ kiểm chủ của `cancelAppointment`. Nhân viên ghi giúp và gỡ mọi dòng nằm trong service đó. Route mới chỉ gọi hàm.

Phương án 2 được 4. Kiểm chủ của dòng chờ nằm ở `waitlistService`, đúng tầng service. Mẫu đang chạy nằm ở `cancelAppointment`. Một lỗ kiểm chủ ở service mới không được cửa demo bù. Hai service không dùng chung một chỗ kiểm cho dòng chờ.

Phương án 3 được 1. Chủ luật nằm ngoài tầng service của ứng dụng. WL-BR-39 đòi việc mới đi qua chỗ giữ luật trong ứng dụng.

### C6 — Độ phức tạp

Phương án 1 được 4. Không tiến trình mới, không thư viện mới, không hop kích hoạt. `appointmentService` thêm các hàm chờ bên cạnh đặt, hủy và xác nhận.

Phương án 2 được 3. Thêm một service trong cùng tiến trình, đúng hướng một chủ cho các mã WL-BR và đúng nguyên tắc III. Thêm một hợp đồng HTTP chỉ để kích hoạt sau hủy, và hai nơi ghi lịch.

Phương án 3 được 1. Tiến trình mới vượt quy mô một lệnh compose. Thư viện hàng đợi hoặc lập lịch là dependency runtime mới.

### C7 — Quay lại khi sai

Phương án 1 được 3. Khối chọn người nằm trong `cancelAppointment`, sau commit và trước response. Gỡ khối đó đưa đường hủy về thân cũ, và các lần hủy đã commit không bị rollback. Trong lúc khối đó còn lỗi và lỗi thoát ra ngoài hàm, mã HTTP của HT-API-16 có thể đổi dù lịch đã hủy.

Phương án 2 được 5. Bỏ lời gọi trong hai file giao diện và bỏ route mới thì thân hủy và đặt giữ nguyên từng dòng. Bảng mới có thể còn mà đường cũ không đọc.

Phương án 3 được 2. Gỡ tiến trình đưa Express về cách chạy cũ. Các dòng tiến trình đó đã ghi vào `appointments` và `slots` nằm ngoài middleware lỗi của `server.js`.

## Khuyến nghị

Khuyến nghị phương án 1. Tổng có trọng số 390, trung bình 3,90. Phương án 2 ở 375 và 3,75. Phương án 3 ở 215 và 2,15. Đây là khuyến nghị của lượt đánh giá, không phải quyết định cuối. Cột người chọn do mục Người chọn điền.

Lý do của khuyến nghị: cửa WL-BR-01 và AC-10.1 nằm trong request hủy thành công, sau khi lịch đã commit, nên hủy qua API vẫn tới chỗ chọn một người. Một service giữ luật chờ và luật một slot một lịch đang hoạt động. Không có lời gọi service sang service. Khóa dòng và chỉ mục duy nhất đứng ở service đang giữ HT-BR-07 và HT-BR-08. Với trọng số của bản này, cửa Must và một chỗ ghi nặng hơn việc giữ thân `cancelAppointment` nguyên từng dòng.

Đánh đổi đi kèm khuyến nghị:

- Suất đang có đề xuất chưa kết thúc vẫn có trong HT-API-07 và HT-API-08, và HT-API-12 vẫn trả 201 khi slot còn `available`. AC-11.3 không nằm trên HT-API-09. Ghi chú US-11 nằm ở route mới.
- Hủy và tạo đề xuất là hai giao dịch. Hủy đã thành công mà giao dịch sau lỗi thì có thể chưa có đề xuất.
- RV13 và đường đặt cũ chưa đứng trong một giao dịch. Chỗ đó còn là câu Cần xác nhận của B2.
- `appointmentService` ôm thêm luật chờ.
- Lỗi của giao dịch thứ hai phải không đổi mã và body của HT-API-16.

Rủi ro còn lại nếu đi theo khuyến nghị: hai lời chấp nhận dựa vào khóa dòng và chỉ mục đang có; người ghi sau không có lịch. Thiếu chỉ mục duy nhất thì kiểm tra trong service không đủ theo nguyên tắc V. AC-10.17 chỉ chạy khi `bookAppointment` được mở rộng bằng một ghi phụ sau đặt thành công, và ghi phụ đó không được đổi mã HTTP. Việc mở rộng đó chưa nằm trong phương án đã mô tả.

## Giả định nào đổi thì phương án khác hợp hơn

Hai câu Cần xác nhận của B2 là chỗ tổng có thể đổi chiều. Phương án 3 không có câu đó: nguồn đã cấm.

| Nếu điều này xảy ra | Phương án hợp hơn | Cách tổng đổi |
| --- | --- | --- |
| Giao dịch thứ hai trong `cancelAppointment`, sau commit và trước response, không được tính là WL-BR-01 và AC-10.1. Đồng thời lời gọi từ `patient.js` và `staff.js` ngay sau HT-API-16 trả thành công được tính là cửa đó. | Phương án 2 | C1 của phương án 1 không còn ở mức 4. Phương án 1 vừa sửa thân hủy vừa không được nhận là đã chọn người. C1 của phương án 2 lên 4, cộng 25 điểm có trọng số, tổng 400, cao hơn 390. |
| Người đọc nguyên tắc I theo nghĩa cấm thêm nhánh trên đường trả response của HT-API-16, kể cả nhánh giữ lỗi sau commit. | Phương án 2 | C3 của phương án 1 xuống 3, trừ 20. C2 xuống 2, trừ 15. Tổng phương án 1 còn 355, thấp hơn 375. Nguồn hiện cấm đổi request, response và mã lỗi. Nguồn chưa cấm một khối sau commit nằm trong cùng hàm. |
| Cả hai câu Cần xác nhận của B2 đều không được công nhận: giao dịch trong `cancelAppointment` không tính, lời gọi từ giao diện cũng không tính. | Không phương án nào trong bộ ba | C1 của phương án 1 và phương án 2 cùng mất cửa WL-BR-01. Phương án 3 vẫn bị cấm. Chọn chỗ đặt trách nhiệm khác nằm ngoài bước này. |

Độ nhạy chưa đủ để đổi khuyến nghị: nếu C4 của phương án 1 bị kéo xuống 3 vì RV13 chưa đóng với cả hai phương án trong tiến trình, tổng phương án 1 còn 375, hòa phương án 2. Khuyến nghị hiện giữ mức 4 vì còn một service ghi và khe sau hủy nằm trong cùng request.

Phương án 3 chỉ vào được tập được phép nếu RV03, nguyên tắc II, CTX-HT-01 và WL-BR-19 bị bỏ. Các điều đó đã chốt theo hướng cấm. File này không ghi Cần xác nhận cho việc nới chúng.

## Người chọn

Người dùng, 2026-12-08. Chọn phương án 2. Khuyến nghị lượt 1 giữ nguyên: phương án 1, tổng có trọng số 390. Ma trận và điểm không đổi. Bốn dòng dưới là quyết định, và quyết định lệch khuyến nghị.

Ba câu còn mở của B2 được đóng trong phạm vi quyết định này.

- Lời gọi trong `patient.js` và `staff.js`, sau khi `POST /api/appointments/:id/cancel` trả thành công và trước `medbook:reload`, được tính là cửa WL-BR-01 và WL-BR-27. Hai hàm hủy đang chạy đều gọi API, báo đã hủy, rồi phát sự kiện tải lại. Lời gọi mới đứng giữa báo đã hủy và sự kiện tải lại. Route mới gọi một hàm của `waitlistService`. Route hủy không gọi thêm service.
- Giao dịch thứ hai trong `cancelAppointment` cũng khớp chữ của WL-BR-01, và không được dùng. Nguyên tắc I đã chốt: thay đổi chỉ được thêm endpoint mới, không sửa endpoint cũ. Khối đó đứng trên đường trả response của HT-API-16, tức trên đường 14 test đang gọi.
- `waitlistService` và `appointmentService` cùng ghi `appointments` và `slots` được chấp nhận. Chỉ mục `one_active_appointment_per_slot` là lớp cuối cho hai lịch đang hoạt động. Blueprint chốt một thứ tự khóa dòng. Câu này không mở quyền sửa `bookAppointment`.

| Phương án | Điểm thô | Tổng có trọng số | Trung bình có trọng số | Khuyến nghị lượt 1 | Người chọn |
| --- | --- | --- | --- | --- | --- |
| Phương án 1 | 27 | 390 | 3,90 | Có | |
| Phương án 2 | 27 | 375 | 3,75 | | Có |
| Phương án 3 | 14 | 215 | 2,15 | | |

| Phương án chọn | Lý do | Đánh đổi chấp nhận | Rủi ro còn lại |
| --- | --- | --- | --- |
| Phương án 2. `waitlistService` mới, cùng tiến trình Express. | WL-BR-01 và WL-BR-27 đòi hệ thống chọn người khi một lịch đang hoạt động bị hủy, không cần nhân viên bấm, và không bắt lần chọn nằm trong `cancelAppointment`. Khoảng cách 390 và 375 là C1 cộng C4. Hai mức cao của phương án 1 đứng trên câu còn mở, và được chấm lệch chiều với câu của phương án 2. Khi cửa lời gọi từ giao diện được công nhận, C1 của phương án 2 lên 4, tổng có trọng số thành 400. Nguyên tắc I cấm sửa endpoint cũ. Thân `cancelAppointment`, `bookAppointment`, `createSlot` và `updateSlot` giữ nguyên, nên 14 test không đi qua SQL mới. Lỗi lần chọn nằm ở route mới, và route đó gọi lại được. Phương án 1 mở giao dịch thứ hai trên mọi hủy thành công. Lỗi thoát khỏi hàm thì mã HTTP của HT-API-16 đổi dù lịch đã commit. Lần hủy sau trả 409, nên lần chọn đã mất không có cửa chạy lại. RV03 và WL-BR-19 không có việc nền để bù cửa đó. Nguyên tắc VI được đáp bằng một chủ cho các mã WL-BR. Phương án 3 vẫn bị CTX-HT-01, RV03, WL-BR-19, nguyên tắc II và WL-BR-36 cấm. | Hủy gọi thẳng HT-API-16, không qua `patient.js` hay `staff.js`, không tạo đề xuất. Cửa chọn người trên giao diện là một lời gọi HTTP mới. Hai service cùng ghi `appointments` và `slots`. Suất đang có đề xuất chưa kết thúc vẫn có trong HT-API-07 và HT-API-08. HT-API-12 vẫn trả 201 khi slot còn `available`. AC-10.17, vế «không đặt được» của AC-10.1 và của WL-BR-28, cùng AC-11.3 trên HT-API-09, không nằm trong phương án được chọn. Ghi chú của US-11 nằm ở chỗ xem mới. Kiểm chủ của dòng chờ viết lại trong `waitlistService`. Không có request thì chuỗi đứng, đúng RV03. Nhân viên vẫn bấm được «Chặn giờ» trên slot `available` trong hạn đề xuất. | Lời gọi thứ hai không chạy, hoặc người rời trang trước khi gọi: hủy đã xong, chưa có đề xuất, không có việc nền chạy lại. Blueprint phải để route kích hoạt gọi lại được cho đúng lịch đã `cancelled`, và lỗi của route đó không được thành mã của HT-API-16. `medbook:reload` phát trước lời gọi mới thì màn tải lại lúc chưa có đề xuất; lời gọi phải đứng trước sự kiện đó. Thứ tự khóa của đường chấp nhận trong `waitlistService` và của F-1 có thể ngược nhau trên cùng cặp dòng lịch và slot. Chỉ mục không chặn deadlock; blueprint phải chốt một thứ tự. Phép so giờ của RV12 trên route mới tính sai thì người được mời đổi hoặc không có đề xuất, trong khi người hủy đã thấy thành công. HT-API-11 trong lúc đề xuất còn hạn đưa slot khỏi `available`. Mở chặn không kích hoạt danh sách chờ, và phương án chưa có luật đóng đề xuất khi PUT đó chạy. B4 không được khép AC-10.17 bằng cách sửa thân `bookAppointment`. |

Bước sau chi tiết hóa đúng phương án 2. Phương án 1 và phương án 3 không được mở lại trong blueprint, trừ khi người mở lại quyết định này.

## Phản biện

Lượt 2, người review độc lập. Mục này không sửa ma trận, không sửa điểm, và không đổi khuyến nghị lượt 1. Khuyến nghị vẫn là phương án 1, tổng có trọng số 390. Phần dưới ghi giả định đang gánh khoảng cách 15 điểm, rủi ro chưa có trong đoạn «Rủi ro còn lại», và trường hợp người chọn có căn cứ nghiêng phương án khác.

### Giả định yếu

Khoảng cách 390 và 375 nằm ở C1 (25 điểm) và C4 (15 điểm). Cả hai mức đang cộng cho phương án 1 đều dựa trên câu còn mở.

WL-BR-01 và WL-BR-27 nói: khi một lịch đang hoạt động bị hủy, hệ thống chọn người, không cần nhân viên bấm. Hai câu không bắt lần chọn phải nằm trong `cancelAppointment`. Việc giao dịch thứ hai, sau commit và trước response, có được tính là cửa đó hay không đang là «Cần xác nhận» của phương án 1. Thang C1 lại đặt mức 4 cho «nằm trong request hủy» và mức 3 cho «một lời gọi HTTP sau khi hủy đã trả về». Hai mươi lăm điểm có trọng số của C1 là khoảng này, lớn hơn toàn bộ cách biệt hai phương án. Khuyến nghị lấy đúng khoảng đó làm lý do («cửa Must»). Hai câu «Cần xác nhận» bị chấm lệch chiều: câu của phương án 1 được đưa vào C1 mức 4; câu của phương án 2, lời gọi từ `patient.js` và `staff.js` có tính là cửa hay không, bị giữ ở mức 3.

C4 mức 4 cũng vậy. Định nghĩa mức 4 trong file này gồm cả việc RV13 chưa đóng với đường đặt cũ. RV13 đòi tạo đề xuất và việc không cho đặt thường nằm trong một giao dịch có khóa dòng slot. Phương án đã mô tả dùng hai giao dịch. Sau commit của hủy, slot là `available`; `bookAppointment` vẫn khóa slot theo F-1 và vẫn trả 201 khi còn `available`. Cùng một request HTTP không phải cùng một giao dịch. Nguyên tắc V nói giao dịch và khóa dòng. Khi C4 của phương án 1 xuống 3, hai tổng hòa nhau ở 375. Câu giữ khuyến nghị ở thế hòa — «một service ghi và khe sau hủy nằm trong cùng request» — lặp lại giả định này.

Nguyên tắc I có hai câu. Câu đầu giữ request, response và mã lỗi. Câu sau: thay đổi chỉ được thêm endpoint mới, không sửa endpoint cũ. Khuyến nghị đọc câu sau thành «chưa cấm một khối sau commit trong cùng hàm», rồi cho C3 mức 4 với điều kiện lỗi giao dịch thứ hai không thoát ra khỏi hàm. Điều kiện đó là kỷ luật lúc viết code, chưa có trong phương án. C1 mức 4 cần giao dịch thứ hai chạy xong và ghi đề xuất. C3 mức 4 cần lỗi của giao dịch đó bị giữ lại để HT-API-16 vẫn trả mã đang có. Hai mức đòi hai cách xử lý lỗi khác nhau trên cùng một khối. Khi lỗi bị giữ lại, response 200 không còn là dấu hiệu rằng WL-BR-01 đã chạy.

Nguyên tắc VI đòi mỗi quy tắc có một thành phần chịu trách nhiệm. Nó không đòi luật chờ đứng chung file với HT-BR-07 và HT-BR-08. Phương án 1 gộp hai luật vào `appointmentService`. Phương án 2 để các mã WL-BR một chủ, và để hở câu «Cần xác nhận» về hai nơi ghi `appointments` và `slots`. C5 mức 5 đi cùng hướng gộp: kiểm chủ của hàm mới được coi là cùng chỗ với kiểm chủ của `cancelAppointment` vì cùng file. Hàm mới vẫn có thể thiếu phép so chủ. WL-BR-39 đòi việc mới đi qua chỗ giữ luật, ở tầng service. `waitlistService` cũng là tầng đó. Mười điểm có trọng số của C5 thưởng việc khỏi viết lại mẫu kiểm chủ, trong khi lỗ kiểm chủ mà mục C5 gán cho phương án 2 là lỗ hàm mới ở cả hai phương án đều có thể mắc.

AC-10.17 bị tính hai lần, theo hai hướng. Bảng story của phương án 1 ghi nhánh này còn chạy được trên đường đặt cũ, bằng một ghi phụ sau khi đặt thành công. Căn cứ C4 và mục rủi ro của B2 nói ghi phụ đó chưa nằm trong phương án đã mô tả, và điểm không tính việc mở rộng `bookAppointment`. Mở rộng đó sửa thân hàm đang phục vụ HT-API-12, tức là đổi C2 và C3 của phương án vừa được chấm. Phương án 2 cũng không đáp AC-10.17. Tổng 390 không có nghĩa vế giữ suất của US-10 đã nằm trong phương án được khuyến nghị.

### Rủi ro bị bỏ

Năm rủi ro sau không có trong đoạn «Rủi ro còn lại nếu đi theo khuyến nghị».

Hủy đã trả thành công, giao dịch sau lỗi, chuỗi đứng và không có cửa chạy lại. Lỗi bị giữ trong hàm thì người gọi thấy hủy thành công, không có đề xuất, và không có ghi chú cho nhân viên. RV03 và WL-BR-19 không có việc nền để chạy lại lần chọn. Gọi lại HT-API-16 thì lịch đã ở trạng thái hủy: hàm hiện tại trả 409 trước commit và không mở giao dịch thứ hai. Lần chọn đã mất không được kích lại bằng lệnh hủy. Phương án 2 cũng mất đề xuất khi lời gọi thứ hai không chạy. Route mới của phương án đó còn để gọi lại, và lỗi của route đó không phải mã của HT-API-16.

Mọi lần hủy thành công đều mở giao dịch thứ hai, kể cả hủy khi không có dòng chờ và kể cả ca hủy trong `tests/api.test.js`. Khối mới đứng trên đường trả response của endpoint buổi học. Vi phạm chỉ mục hoặc lỗi SQL không được bắt trong hàm thì đi qua middleware của `server.js`. HT-GAP-06 đang trả `error.message` của PostgreSQL. Lịch đã commit ở giao dịch trước, mã HTTP của HT-API-16 vẫn đổi. C7 nói lỗi có thể thoát. Phạm vi chưa được ghi: mọi hủy thành công, không chỉ hủy có người đang chờ. Ca kiểm của AC-10 vì thế đi qua cùng endpoint với 14 test cũ. Nguyên tắc VIII không được chấm ở bước này; việc lần chọn chỉ tới được bằng cách sửa đường hủy vẫn là rủi ro thiết kế.

Chặn giờ trong lúc đề xuất còn hạn. B1 đã ghi: sau hủy, `staff.js` tải lại màn lịch làm việc; slot `available` vẫn có nút «Chặn giờ»; HT-API-11 ghi `booked` mà không cần lịch. Giao dịch thứ hai chỉ khóa slot lúc tạo đề xuất, không giữ khóa suốt hạn 15 phút. Nhân viên chặn suất đang mời thì suất hết `available` trong lúc đề xuất còn. Mở lại slot đang chặn không kích hoạt danh sách chờ (WL-BR-01, AC-10.9). Phương án đã mô tả không có luật đóng đề xuất khi PUT đó chạy. Phương án 2 cùng lỗ này. Đoạn rủi ro của khuyến nghị không nhắc HT-API-11.

Phép so giờ của RV12 nằm trên đường hủy. Cột ngày và giờ của slot là giờ tường, phiên PostgreSQL chạy UTC (HT-GAP-23). Phép so 30 phút trong giao dịch thứ hai tính sai thì người được mời đổi, hoặc không có đề xuất, ngay trong HT-API-16. Lỗi ném ra khỏi hàm thì đụng mã hủy. Lỗi bị giữ lại thì người hủy thấy thành công và không thấy vì sao không có đề xuất. Phương án 2 để phép so đó trên route mới: HT-API-16 đã trả body cũ, lỗi hiện ở lời gọi sau.

Thứ tự khóa không thành một chỗ chỉ vì cùng một file. F-2 khóa dòng lịch rồi mới ghi slot. F-1 khóa dòng slot. Giao dịch thứ hai, theo B2, khóa lại dòng slot sau khi khóa lịch đã thả. Chấp nhận trong cùng service ghi lịch bằng đường riêng, không đi qua `bookAppointment`, và lúc chấp nhận còn đọc lịch đang hoạt động của bệnh nhân (WL-BR-33). Một đường giữ khóa lịch rồi lấy khóa slot, đường kia giữ khóa slot rồi khóa dòng lịch, là hai thứ tự ngược trên cùng cặp dòng. «Một service ghi» chưa gom thứ tự khóa. Đây là rủi ro của việc thêm đường mới vào service đang có F-2 ngược F-1, chưa phải lỗi đã chạy.

### Trường hợp phương án khác hợp hơn

Các hàng dưới không sửa điểm trong ma trận. Đó là cách đọc người chọn có thể dùng khi bốn dòng «Người chọn» được điền.

| Nếu người chọn nhận điều này | Hợp hơn | Cách so với điểm đang ghi |
| --- | --- | --- |
| Cả giao dịch trong `cancelAppointment` lẫn lời gọi từ `patient.js` và `staff.js` đều thỏa WL-BR-01 và WL-BR-27. Luật không bắt vị trí nằm trong hàm hủy. | Phương án 2 | Hàng độ nhạy sẵn có chỉ đổi chiều khi cửa của phương án 1 bị bác. Trường hợp này giữ C1 của phương án 1 ở mức 4. C1 của phương án 2 lên 4 thì tổng phương án 2 thành 400, cao hơn 390. Thang C1 hiện không có mức nào cho «cả hai cửa đều đúng luật»: mức 4 và mức 3 là hai vị trí code, không phải hai mức đạt luật. |
| Hủy trả 200 mà không có đề xuất, và không có request nào chạy lại lần chọn, nặng hơn một route mới có thể gọi lại. | Phương án 2 | Cùng kết cục «hủy xong, chưa có đề xuất». Phương án 1 đóng cửa chạy lại: lần hủy sau trả 409 và không mở giao dịch thứ hai. Phương án 2 còn route kích hoạt. C7 đang chấm 3 và 5; trọng số 5 không diễn được việc mất hẳn lần chọn. |
| Câu «không sửa endpoint cũ» của nguyên tắc I được đọc là không sửa hàm đang phục vụ HT-API-16. Buổi học hỏng khi mã của endpoint đó đổi. | Phương án 2 | Hàng độ nhạy thứ hai đã kéo phương án 1 xuống 355. Một chỗ trong hàng đó lệch thang: C2 mức 2 trong định nghĩa là thêm tiến trình, trong khi sửa thân hàm mà vẫn một tiến trình nằm ở mức 3 của chính thang này. Kéo C2 xuống 2 làm phương án 1 tụt sâu hơn định nghĩa mức đã viết. Phần còn lại của hàng đó vẫn đứng: C3 không còn ở mức 4 nếu khối mới nằm trên đường trả response. |
| C4 của phương án 1 ở mức 3 vì RV13 chưa đóng, hai tổng hòa 375. | Phương án 2, nếu người chọn lấy thân `cancelAppointment` và C7 làm chỗ phân | Câu phân hòa trong file («cùng request», một service ghi) là giả định yếu ở trên, không phải hệ quả của nguyên tắc V. Giữ khuyến nghị ở thế hòa là một lựa chọn, không phải kết quả bắt buộc của ma trận. |
| AC-10.17 và câu «không đặt được» của WL-BR-28 phải có trong phương án trước khi chọn. | Không phương án nào trong bộ ba, với phần đã được chấm | Cả hai phương án trong tiến trình đều để HT-API-12 trả 201 khi slot còn `available`. Khép AC-10.17 bằng cách sửa `bookAppointment` là việc điểm đã loại khỏi phương án 1. Việc đó cũng phá điều phương án 2 đang giữ: thân `bookAppointment` nguyên từng dòng. |
| Quá hạn và lần mời kế phải chạy khi không ai mở MedBook. | Vẫn không phải phương án 3 | RV03, WL-BR-19, nguyên tắc II và CTX-HT-01 đã chốt theo hướng cấm. AC-10.5 được đáp bằng phép so trong request. Chuỗi đứng khi không có request là điều nguồn đã nhận. Nới các điều đó nằm ngoài file này. |

Chỗ khuyến nghị lượt 1 vẫn đứng, và mục này không gỡ. Phương án 3 bị cấm bởi nguồn đã chốt; điểm 1 ở C1, C5 và C6 khớp hướng cấm đó. Hủy gọi thẳng HT-API-16, không qua `patient.js` hay `staff.js`, vẫn tới lần chọn ở phương án 1 và không tới ở phương án 2. Không có lời gọi service sang service. Với giao diện đang chạy, giao dịch thứ hai xong trước response thì `medbook:reload` chạy sau khi đề xuất đã được ghi, nếu giao dịch đó thành công. Phương án 2 phải đặt lời gọi mới trước sự kiện tải lại; file B2 chưa khóa thứ tự đó với `patient.js` và `staff.js`.

Người chọn còn để trống ở lúc viết mục này. Bốn dòng quyết định không được điền từ mục phản biện này. Ngày 2026-12-08, người dùng đã điền mục Người chọn: phương án 2.
