Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — User story

> **Bước:** A3 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Xác nhận:** người dùng, 2026-12-08
> **Nguồn:** `business-rules.md` phần 1 (HT-BR-01 … HT-BR-16), `clarification-log.md` Q01–Q57 đều `Answered`, actor trong hiện trạng (`business-problem.md` mục 4)
> Phần 2 `business-rules.md` vẫn trống. Story không thêm quy tắc ngoài phần 1 và các câu đã trả lời. Không có câu `Status = Open`. Cột «Câu còn mở» ghi «—».
> Actor trong hệ thống: **Bệnh nhân**, **Nhân viên**. Bác sĩ không thao tác và không nhận tin (Q37). Không có vai Admin (Q52). Tổ điều phối lịch khám trả lời nhật ký và không phải vai đăng nhập (Q38).

Mỗi story một mục tiêu: Là [actor], tôi muốn [khả năng], để [giá trị].

## Bản đầu đề xuất

`có` khi thiếu story đó thì chưa khép được vòng này: đưa người vào danh sách, hủy một lịch đang hiệu lực thì mời đúng một người theo thứ tự đã trả lời, người đó thấy đề xuất và chấp nhận hoặc từ chối, quá hạn hoặc từ chối thì sang người kế, hết người thì suất dành cho người đặt thường và nhân viên thấy.

Mức ưu tiên nằm trong vòng đó vì bệnh nhân tự ghi chỉ được mức Thường, và chỉ nhân viên gán Khẩn hoặc Ưu tiên (Q09). Không gán được thì thứ tự đã trả lời không chạy với người cần xét trước.

`không`: chỉ tay một người, bỏ qua, dừng chuỗi, trả lời thay qua điện thoại, gửi lại tin khi chưa tới. Vòng trong MedBook vẫn khép bằng bệnh nhân tự xem và tự trả lời. Khi tin chưa tới, bệnh nhân vào MedBook vẫn thấy đề xuất và vẫn trả lời trong hạn cũ (Q34).

11 story `có`, 5 story `không`.

---

## Bệnh nhân

| ID | Actor | User Story | Giá trị | Câu còn mở | Thuộc bản đầu đề xuất (có/không) |
| --- | --- | --- | --- | --- | --- |
| US-01 | Bệnh nhân | Là bệnh nhân, tôi muốn tự đăng ký chờ một đích — một bác sĩ, hoặc một chuyên khoa nếu bác sĩ nào trong khoa cũng được — để được xét khi có suất của đúng đích đó. | Được xét khi có suất của đích đang chờ. | — | có |
| US-02 | Bệnh nhân | Là bệnh nhân, tôi muốn gỡ dòng chờ của mình, để thôi được xét cho đích đó. | Rời một đích khi không còn chờ. | — | có |
| US-03 | Bệnh nhân | Là bệnh nhân, tôi muốn xem trong MedBook các dòng chờ và đề xuất của chính mình, để biết đích đang chờ, đề xuất đang mở cùng thời điểm hết hạn, và kết cục của đề xuất đã kết thúc. | Tự theo dõi việc chờ và lời mời của mình trong MedBook. | — | có |
| US-04 | Bệnh nhân | Là bệnh nhân, tôi muốn chấp nhận đề xuất của mình khi còn trong hạn, để có lịch đã đặt đang chờ nhân viên xác nhận, đúng hình thức trên đề xuất, và dòng chờ của đúng đích đó được gỡ. | Suất đang mời thành lịch của mình. | — | có |
| US-05 | Bệnh nhân | Là bệnh nhân, tôi muốn từ chối đề xuất của mình khi còn trong hạn, để người phù hợp kế tiếp được xét suất này, tôi vẫn còn trong danh sách chờ, và suất vừa từ chối không mời lại tôi. | Nhường suất này và vẫn chờ suất khác. | — | có |

## Nhân viên

| ID | Actor | User Story | Giá trị | Câu còn mở | Thuộc bản đầu đề xuất (có/không) |
| --- | --- | --- | --- | --- | --- |
| US-06 | Nhân viên | Là nhân viên, tôi muốn ghi giúp một bệnh nhân vào danh sách chờ một đích, để người nhờ qua quầy được xét khi có suất của đích đó. | Người đang chờ ngoài hệ thống được đưa vào danh sách. | — | có |
| US-07 | Nhân viên | Là nhân viên, tôi muốn gỡ bất kỳ dòng chờ nào, để dòng đó thôi được xét. | Sửa danh sách khi một người không còn chờ đích đó. | — | có |
| US-08 | Nhân viên | Là nhân viên, tôi muốn gán hoặc đổi mức ưu tiên trên một dòng chờ theo Khẩn, Ưu tiên hoặc Thường, để mức cao hơn được xét trước. | Người Khẩn và Ưu tiên được xét trước người Thường khi cùng khớp đích. | — | có |
| US-09 | Nhân viên | Là nhân viên, tôi muốn xem mọi dòng chờ và mọi đề xuất, để biết ai đang chờ và từng suất đang mời ai. | Thấy toàn bộ danh sách chờ và các đề xuất tại quầy. | — | có |
| US-10 | Nhân viên | Là nhân viên, tôi muốn khi bệnh nhân hoặc tôi hủy một lịch đang hiệu lực, kể cả lịch đã xác nhận, nếu suất còn ít nhất 30 phút trước giờ bắt đầu theo giờ Việt Nam, thì một người được mời theo thứ tự khớp đích, rồi mức ưu tiên, rồi thời gian chờ, với hạn 15 phút kể từ lúc đề xuất được tạo; từ chối hoặc quá hạn thì sang người kế; suất của đề xuất chưa kết thúc không hiện là giờ trống và không đặt được theo luồng đặt lịch thường, để suất hủy tới người đang chờ mà quầy khỏi gọi từng người. | Suất hủy được mời lần lượt cho đúng người đang chờ. | — | có |
| US-11 | Nhân viên | Là nhân viên, tôi muốn thấy khi một suất hủy không có người chờ phù hợp, hoặc đã xét hết mà không ai nhận, để biết suất đó dành cho người đặt lịch thường. | Biết suất đã xong chuỗi mời và dành cho người đặt thường. | — | có |
| US-12 | Nhân viên | Là nhân viên, tôi muốn chấp nhận hoặc từ chối một đề xuất thay bệnh nhân khi họ gọi quầy, để lượt mời có cùng kết quả như khi họ tự trả lời, và việc trả lời được nhận ra là của nhân viên. | Khép lượt mời khi bệnh nhân trả lời qua điện thoại tại quầy. | — | không |
| US-13 | Nhân viên | Là nhân viên, tôi muốn chỉ một người còn hợp lệ để mời trước trên suất đang mời, để người đó nhận lượt trước những người đứng sau trong thứ tự. | Mời trước một người hợp lệ mà quầy chọn trên suất đang mời. | — | không |
| US-14 | Nhân viên | Là nhân viên, tôi muốn bỏ qua người đang tới lượt trên suất đang mời, để người đó không nhận suất này và dòng chờ của họ vẫn còn. | Suất này sang người sau; người bị bỏ qua vẫn chờ suất khác. | — | không |
| US-15 | Nhân viên | Là nhân viên, tôi muốn dừng việc mời trên suất đang mời, để đề xuất đang chờ được thu hồi, bệnh nhân thấy đề xuất không còn, dòng chờ của họ vẫn còn, suất về trống, và việc dừng không bị ghi là từ chối. | Chấm dứt chuỗi mời của một suất và để suất trống. | — | không |
| US-16 | Nhân viên | Là nhân viên, tôi muốn biết khi tin của một đề xuất chưa tới bệnh nhân và gửi lại được trong hạn đang chạy, để người đó vẫn trả lời đến hết hạn cũ và lượt không sang người khác. | Tin chưa tới không làm mất lượt đang chờ trả lời. | — | không |

---

Các tình huống trên thẻ feature và các ngoại lệ đã trả lời — dữ liệu không hợp lệ, trùng giờ, hai người chấp nhận cùng một suất, chấp nhận sau hết hạn, tin gửi không tới — là kết quả của các story trên, không tách thành story riêng vì không phải một mục tiêu mới. Hủy lịch, đặt lịch thường, xác nhận lịch và quản lý slot giữ nguyên HT-BR; thêm slot mới và mở lại slot đang chặn không mở chuỗi mời (Q01).
