Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Quy tắc nghiệp vụ

> **Bước:** A1 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Xác nhận:** người dùng, 2026-12-08. Phần 1 chốt cùng ngày. Phần 2 chốt 2026-12-08, từ câu trả lời Q01–Q57 của tổ điều phối lịch khám (Q38).
> **Nguồn phần 1:** `context/boi-canh-chung/02-quy-tac-nghiep-vu.md` (HT-BR-01 … HT-BR-16)
> **Nguồn phần 2:** `clarification-log.md`. Mỗi mã dẫn đúng câu đã trả lời. Giả định ở `business-problem.md` mục 11 không dùng. Sáu mã BR-01, BR-03, BR-06, BR-10, BR-14, BR-16 trong `08-khoang-trong.md` không dùng (Q47).
> Phần 1 là luật hệ thống đang thực thi. Chức năng này không được phá các luật đó. Phần 2 là luật mới của danh sách chờ.

Mã HT-GAP không nằm ở file này. Đó là lỗi, chỗ thiếu, hoặc tài liệu lệch (`08-khoang-trong.md`), được nhắc trong `business-problem.md` mục 10 và mục 12.

Mã phần 2 cấp một lần, tiền tố `WL-BR`. Bỏ một mã thì đánh `[BỎ]`, không xóa số. Chỗ câu trả lời không nói thì mã không nói thêm.

---

## 1. Quy tắc đang thực thi — không được phá

Mỗi mã dưới đây giữ nguyên nghĩa đã ghi trong hiện trạng. Cột “Chức năng này phải giữ” nói chỗ danh sách chờ đụng luật đó.

| Mã | Quy tắc đang thực thi | Chức năng này phải giữ |
| --- | --- | --- |
| **HT-BR-01** | Đăng nhập demo bằng email và mật khẩu. Email được cắt khoảng trắng, không phân biệt hoa thường. Thiếu email hoặc mật khẩu thì 400. Sai thì 401. Không đăng nhập chỉ bằng mã người dùng. Kết quả không chứa mật khẩu. | Bệnh nhân và nhân viên vẫn vào hệ thống bằng cửa này. |
| **HT-BR-02** | Mọi endpoint, trừ kiểm tra sức khỏe, danh sách tài khoản demo và đăng nhập demo, đòi header `X-Demo-User-Id`. Thiếu header, header không đọc ra số, hoặc không có người dùng đó thì 401. | Mọi thao tác ngoài đăng nhập vẫn đi qua cửa này. |
| **HT-BR-03** | Bệnh nhân và nhân viên đều xem được chuyên khoa, bác sĩ, giờ trống. Bệnh nhân đặt lịch và xem lịch của mình. Nhân viên xem mọi lịch, xác nhận, xem slot quản lý, thêm và sửa slot. Bệnh nhân hủy lịch của mình; nhân viên hủy mọi lịch. Sai vai trò thì 403. Quyền hủy nằm trong service. | Ma trận quyền trên các việc hiện có giữ nguyên. |
| **HT-BR-04** | Danh sách tài khoản demo và thông tin người dùng hiện tại chỉ gồm mã, tên, email, vai trò, mã hồ sơ bệnh nhân. Không có mật khẩu. | Các API tài khoản này không lộ mật khẩu. |
| **HT-BR-05** | Chỉ đặt được slot còn trống. Không thấy slot thì 404 “Không tìm thấy khung giờ”. Slot đã đặt thì 409 “Khung giờ đã được đặt”. Thiếu `slotId` thì 400. | Đường đặt lịch hiện có giữ nguyên điều kiện và các mã lỗi này. Slot đang có đề xuất chưa kết thúc không hiện là giờ trống và không đặt được theo luồng này (WL-BR-28). |
| **HT-BR-06** | Đặt thành công tạo lịch ở trạng thái đã đặt (chờ xác nhận) và chuyển slot sang đã đặt, trong cùng một giao dịch. Hình thức là online khi bệnh nhân chọn online; mọi giá trị khác thành trực tiếp. Lịch thuộc bệnh nhân đang đăng nhập. | Kết quả của một lần đặt lịch hiện có giữ nguyên. Chấp nhận đề xuất là đường riêng (WL-BR-20): lịch đã đặt chờ xác nhận, hình thức đúng như trên đề xuất. Hình thức lạ không bị sửa thành trực tiếp (WL-BR-16). |
| **HT-BR-07** | Một slot chỉ có một lịch đang hoạt động. Đang hoạt động gồm đã đặt và đã xác nhận. Khóa dòng slot khi đặt, và chỉ mục duy nhất từng phần ở cơ sở dữ liệu. Lịch đã hủy không chiếm slot, nên slot đặt lại được sau khi hủy. | Luật một slot một lịch đang hoạt động vẫn giữ nguyên. Khóa dòng và chỉ mục duy nhất từng phần vẫn là cách luật này đang được giữ. |
| **HT-BR-08** | Hai yêu cầu đặt cùng một slot cùng lúc: một lần thành công (201), một lần bị từ chối (409), không lỗi hệ thống. | Đường đặt lịch đồng thời hiện có giữ kết quả này. Hai bệnh nhân cùng chấp nhận một slot khi slot chưa có lịch đang hoạt động: người ghi nhận trước có lịch, người kia không có lịch (WL-BR-33). |
| **HT-BR-09** | Hủy: không thấy lịch thì 404. Bệnh nhân chỉ hủy lịch của mình; lịch người khác thì 403. Nhân viên hủy mọi lịch. Lịch đã hủy thì 409, và đã hủy là trạng thái cuối. Thành công thì lịch đã hủy và slot còn trống, trong cùng một giao dịch. Cả lịch đã đặt và lịch đã xác nhận đều hủy được. | Ví dụ “bệnh nhân hủy lịch” trong yêu cầu thô đi qua luật này. Điều kiện hủy, trạng thái cuối, và việc slot về còn trống trên đường hủy hiện có giữ nguyên. Hủy lịch đã đặt và hủy lịch đã xác nhận đều kích hoạt danh sách chờ (WL-BR-01). |
| **HT-BR-10** | Chỉ nhân viên xác nhận. Chỉ chuyển được từ đã đặt sang đã xác nhận. Đã xác nhận, đã hủy, hoặc không tồn tại thì 409 “Chỉ xác nhận được lịch đang chờ xác nhận”. | Đường xác nhận hiện có giữ nguyên điều kiện và mã lỗi. Xác nhận lịch không gửi tin cho bác sĩ (WL-BR-37). |
| **HT-BR-11** | Bệnh nhân chỉ thấy lịch của mình, mới nhất trước. Nhân viên thấy mọi lịch, lọc theo ngày, kèm tên và số điện thoại bệnh nhân. | Hai cách xem lịch này giữ nguyên trên các API hiện có. |
| **HT-BR-12** | Danh sách giờ trống dành cho bệnh nhân chỉ gồm slot còn trống, ngày từ hôm nay trở đi, sắp theo ngày, giờ, tên bác sĩ. | Danh sách giờ trống hiện có giữ bộ lọc này. Slot đang có đề xuất chưa kết thúc không nằm trong danh sách đó (WL-BR-28). |
| **HT-BR-13** | Tìm bác sĩ theo chuyên khoa (khớp chính xác) và/hoặc theo tên (chứa chuỗi, không phân biệt hoa thường). Mỗi bác sĩ kèm số giờ trống từ hôm nay. Không khớp thì danh sách rỗng. | Cách tìm bác sĩ và cách đếm giờ trống trên API hiện có giữ nguyên. |
| **HT-BR-14** | Thêm slot bắt buộc có bác sĩ, ngày, giờ bắt đầu, giờ kết thúc. Thiếu trường thì 400. Slot mới luôn còn trống. | Đường thêm slot hiện có giữ các điều kiện này. Thêm slot mới không kích hoạt danh sách chờ (WL-BR-01). |
| **HT-BR-15** | Nhân viên sửa giờ bắt đầu, giờ kết thúc, trạng thái. Trạng thái chỉ được còn trống hoặc đã đặt. Không được mở lại slot đang có lịch hoạt động (409); muốn giải phóng thì hủy lịch. Không thấy slot thì 404. | Đường sửa slot hiện có giữ các điều kiện này, gồm việc không mở lại slot đang có lịch hoạt động. |
| **HT-BR-16** | Nhân viên đặt một slot còn trống sang đã đặt mà không tạo lịch hẹn, để chặn giờ. Bệnh nhân không đặt được slot đó. | Slot bị chặn vẫn không phải slot còn trống. Mở lại slot đã chặn không kích hoạt danh sách chờ (WL-BR-01). |

Quy ước phản hồi của các luật trên giữ nguyên: thành công bọc trong `data`, tạo mới trả 201, lỗi trả `error` bằng tiếng Việt.

---

## 2. Quy tắc mới của chức năng

Luật dưới đây chỉ áp cho danh sách chờ. Luồng đặt lịch thường giữ nguyên phần 1, kể cả việc một bệnh nhân vẫn đặt được hai lịch trùng giờ ở hai bác sĩ (Q30, Q53).

Trong hệ thống chỉ có vai bệnh nhân và nhân viên. Tổ điều phối lịch khám chốt các câu này và không phải một vai đăng nhập, cũng không phải một tài khoản mới. Không có vai Admin (Q38, Q52).

### Kích hoạt

| Mã | Quy tắc | Nguồn |
| --- | --- | --- |
| **WL-BR-01** | Chỉ khi một lịch đang hoạt động bị hủy thì hệ thống chọn người trong danh sách chờ. Bệnh nhân hủy hay nhân viên hủy đều tính. Hủy lịch đã đặt và hủy lịch đã xác nhận đều kích hoạt. Thêm slot mới thì không. Mở lại slot đang chặn thì không: hai việc đó để người đặt bình thường. | Q01, Q02, Q25, Q46 |
| **WL-BR-02** | Slot có ngày trong quá khứ, hoặc đã qua giờ bắt đầu, thì không mời ai. Mỗi lần định gửi đề xuất, kể cả lần sang người kế, phải còn ít nhất 30 phút trước giờ bắt đầu. Dưới 30 phút thì không gửi lượt đó. So theo giờ Việt Nam (UTC+7) với giờ bắt đầu của slot. Không gửi được thì slot để trống cho người đặt thường. | Q03, Q17 |
| **WL-BR-03** | Slot có giờ kết thúc trước giờ bắt đầu, hoặc chồng giờ với slot khác của cùng bác sĩ, không đưa vào chọn người. Không gửi đề xuất. Nhân viên thấy slot không hợp lệ vì giờ ngược hoặc chồng giờ. Danh sách chờ không đổi. Bệnh nhân không nhận tin. | Q29 |

### Dòng chờ

| Mã | Quy tắc | Nguồn |
| --- | --- | --- |
| **WL-BR-04** | Một dòng chờ là một bệnh nhân chờ một đích. Đích là một bác sĩ, hoặc một chuyên khoa nếu bệnh nhân nhận bác sĩ nào trong khoa cũng được. Bệnh nhân vào danh sách bằng cách tự đăng ký, hoặc nhờ quầy ghi giúp khi gọi điện. | Q04 |
| **WL-BR-05** | Bệnh nhân tự ghi và tự gỡ dòng của mình. Nhân viên ghi giúp và gỡ bất kỳ dòng nào. Người khác làm thì dòng không đổi, và người đó nhận lời là không đủ quyền. | Q05 |
| **WL-BR-06** | Một dòng chờ phải có bệnh nhân và đúng một đích: một bác sĩ hoặc một chuyên khoa, không ghi cả hai trên cùng một dòng. Lúc bệnh nhân tự ghi, mức ưu tiên không bắt buộc; để trống thì là Thường. Thiếu bệnh nhân, thiếu đích, ghi cả hai đích, hoặc đích không có thật: không tạo dòng, và người đang thao tác được báo thiếu hoặc sai cái gì. | Q06 |
| **WL-BR-07** | Một bệnh nhân được chờ nhiều đích khác nhau cùng lúc. Cùng một đích mà còn dòng thì không ghi thêm. Lần sau bị từ chối. Dòng cũ giữ nguyên, mốc bắt đầu chờ không đổi. | Q07 |
| **WL-BR-08** | Nhân viên xem mọi dòng chờ và mọi đề xuất. Bệnh nhân chỉ xem dòng và đề xuất của chính mình. Chưa đăng nhập thì không xem. | Q08 |
| **WL-BR-09** | Mức ưu tiên có ba giá trị: Khẩn, Ưu tiên, Thường. Khẩn cao nhất. Mức ghi trên dòng chờ, không ghi vào hồ sơ bệnh nhân. Hồ sơ bệnh nhân giữ tên và số điện thoại. Nhân viên được gán và được đổi mức. Bệnh nhân không tự đặt Khẩn hay Ưu tiên. Bệnh nhân tự đăng ký thì mức là Thường. | Q09, Q43, Q48 |

### Chọn người

| Mã | Quy tắc | Nguồn |
| --- | --- | --- |
| **WL-BR-10** | Lúc chọn người, dòng đang là Thường, Ưu tiên hoặc Khẩn thì xét bình thường. Thiếu mức thì coi là Thường và vẫn xét. Giá trị không thuộc ba mức thì bỏ qua dòng đó trong lần chọn này, xét người hợp lệ kế tiếp. Dòng lỗi vẫn nằm đó để nhân viên sửa. Không dừng cả lần chọn chỉ vì một dòng hỏng. | Q10 |
| **WL-BR-11** | Thời gian chờ tính từ lúc dòng chờ được ghi nhận đến lúc đang so để chọn người, bằng phút, làm tròn xuống. Gỡ rồi đăng ký lại thì tính từ lần ghi mới. Chênh nhau dưới một phút thì coi bằng nhau. | Q11 |
| **WL-BR-12** | So đích trên dòng chờ với slot. Dòng chờ một bác sĩ thì chỉ khớp slot của đúng bác sĩ đó. Dòng chờ một chuyên khoa thì khớp slot của bác sĩ thuộc chuyên khoa đó. Không khớp thì không nằm trong tập được xét. Chuyên khoa cần so nằm trên dòng chờ, không nằm trên hồ sơ bệnh nhân. | Q12, Q43 |
| **WL-BR-13** | Loại người không khớp đích trước. Trong những người còn lại: Khẩn trước, rồi Ưu tiên, rồi Thường. Cùng mức thì ai chờ nhiều phút hơn thì trước. Vẫn hòa thì ai được ghi nhận sớm hơn. Vẫn cùng thời điểm ghi nhận thì lấy mã bệnh nhân nhỏ hơn. Cách này luôn ra một người. Không có điểm số riêng. Không tối ưu cả lịch viện, không xếp lại lịch người khác, không dời lịch. | Q13, Q39, Q45 |
| **WL-BR-14** | Khi không có bệnh nhân phù hợp, hoặc danh sách chờ không có dòng nào: slot giữ còn trống, người khác đặt bình thường được, không gửi đề xuất. Nhân viên thấy ghi chú ở slot đó là không có người chờ phù hợp. Bệnh nhân trong danh sách không nhận tin. | Q14 |
| **WL-BR-15** | Một bệnh nhân chỉ có một đề xuất chưa kết thúc. Slot mới chọn trúng người đang còn đề xuất khác thì bỏ qua họ và xét người kế. Đề xuất cũ giữ nguyên đến khi họ trả lời, hết hạn, hoặc bị thu hồi. | Q26 |
| **WL-BR-16** | Hợp lệ của hình thức khám trên đề xuất chỉ có trực tiếp và online. Giá trị khác thì không gửi đề xuất, không tạo lịch, slot để trống, nhân viên thấy là hình thức không hợp lệ. Không tự sửa thành trực tiếp. | Q16 |
| **WL-BR-17** | Lúc chọn: slot, bác sĩ, chuyên khoa hoặc bệnh nhân không có thật, hoặc slot không còn trống để giữ cho đề xuất, thì không chọn ai, không tạo đề xuất, nhân viên thấy lý do. | Q28 |

### Đề xuất, hạn, phản hồi

| Mã | Quy tắc | Nguồn |
| --- | --- | --- |
| **WL-BR-18** | Đề xuất gửi cho bệnh nhân bắt buộc có: tên bệnh nhân, tên bác sĩ, chuyên khoa, ngày khám, giờ bắt đầu, giờ kết thúc, hình thức khám, và thời điểm hết hạn trả lời. Hình thức khám lấy đúng hình thức của lịch vừa hủy. Bệnh nhân không đổi hình thức lúc nhận. | Q15 |
| **WL-BR-19** | Hạn trả lời là 15 phút, tính từ lúc đề xuất được tạo. Giờ Việt Nam (UTC+7) dùng cho hạn và cho giờ trên slot. Hệ thống không có việc đếm giờ nền. Quá hạn được nhận ra bằng cách so thời điểm hiện tại với hạn đã ghi trên đề xuất. Đúng tại thời điểm hết hạn vẫn còn trong hạn. Qua thời điểm đó là quá hạn. | Q17, Q22, Q44 |
| **WL-BR-20** | Chấp nhận trong hạn: đề xuất thành đã chấp nhận. Tạo một lịch của đúng bệnh nhân đó, trạng thái đã đặt và đang chờ nhân viên xác nhận, hình thức đúng như trên đề xuất. Slot chuyển sang đã đặt. Gỡ dòng chờ đúng đích vừa được đáp. Dòng chờ đích khác của họ vẫn còn. Đây là tạo lịch mới trên slot đang trống, không phải đổi lịch. | Q20, Q50 |
| **WL-BR-21** | Bệnh nhân được đề xuất thì tự chấp nhận hoặc từ chối được. Nhân viên được trả lời thay khi bệnh nhân gọi quầy. Kết quả giống bệnh nhân tự trả lời, và phải nhận ra là nhân viên trả lời thay. Người khác gửi thì đề xuất không đổi, và người đó nhận là không đủ quyền. | Q18 |
| **WL-BR-22** | Chỉ nhận đúng hai lựa chọn: chấp nhận hoặc từ chối. Thiếu, hoặc gửi giá trị khác: đề xuất không đổi, vẫn đang chờ. Người gửi nhận là phản hồi không hợp lệ. Không suy ra thành từ chối hay thành chấp nhận. | Q19 |
| **WL-BR-23** | Từ chối trong hạn: đề xuất thành đã từ chối. Dòng chờ vẫn còn, được xét slot khác, và không được xét lại đúng slot này. Không cần lý do. Người tiếp theo là người phù hợp kế tiếp theo WL-BR-13, trừ người đã từ chối hoặc đã quá hạn với chính slot này. Từ chối một đề xuất không còn đang chờ: không đổi đề xuất, không đổi slot, không đụng người đang được xét. Người từ chối nhận là đề xuất đã kết thúc. | Q21 |
| **WL-BR-24** | Đã qua thời điểm hết hạn mà chưa có chấp nhận hoặc từ chối hợp lệ thì là không phản hồi. Đề xuất thành quá hạn. Dòng chờ vẫn còn. Không xét lại slot này. Rồi mời người tiếp theo cùng cách như từ chối. | Q22 |
| **WL-BR-25** | Chấp nhận sau khi đề xuất đã hết hạn thì không nhận. Đề xuất của người đó giữ là quá hạn. Không tạo lịch. Slot không dành cho họ. Đề xuất của người đang được xét sau, nếu còn trong hạn, giữ nguyên. Người chấp nhận muộn nhận là đã hết hạn. | Q23 |
| **WL-BR-26** | Khi danh sách đã được xét hết mà không có chấp nhận còn hiệu lực: slot về còn trống, đặt thường được, không tạo lịch. Nhân viên thấy là đã xét hết danh sách, không ai nhận. Những người đã từ chối hoặc quá hạn với slot này không nhận thêm đề xuất cho slot đó. | Q24 |

### Suất đang được mời

| Mã | Quy tắc | Nguồn |
| --- | --- | --- |
| **WL-BR-27** | Khi có hủy và slot còn đủ 30 phút, hệ thống tự chọn người, gửi đề xuất đầu tiên theo WL-BR-13, không cần nhân viên bấm. Hết hạn hoặc từ chối thì sang người sau. Chấp nhận thì tạo lịch. Nhân viên thêm người, gỡ dòng, đổi mức ưu tiên, xem, và trả lời thay khi các việc đó xảy ra. | Q25, Q39 |
| **WL-BR-28** | Đang có đề xuất chưa kết thúc thì slot đó không hiện là giờ trống và không đặt được theo luồng đặt lịch thường. Nếu người khác vẫn đặt được slot đó: đề xuất đang chờ kết thúc ngay, không tạo thêm lịch, người được mời nhận là khung giờ không còn, và không mời người chờ tiếp vì slot đã có chủ. | Q27 |
| **WL-BR-29** | Trên đúng slot đang mời, nhân viên được chỉ một người còn hợp lệ để mời trước. Hợp lệ nghĩa là đúng đích, không trùng giờ, không đang giữ đề xuất khác, và slot còn đủ 30 phút. Người không hợp lệ thì không gửi, và quầy được báo lý do. Nhân viên được bỏ qua người đang tới lượt: người đó không nhận slot này, dòng chờ của họ vẫn còn. Nhân viên được dừng hẳn: thu hồi đề xuất đang chờ, bệnh nhân thấy đề xuất không còn, việc dừng không tính là từ chối, dòng chờ của họ vẫn còn, slot về trống. | Q25 |
| **WL-BR-30** | Phản hồi tới đề xuất đã trỏ tới slot, bác sĩ, chuyên khoa hoặc bệnh nhân không có thật, hoặc tới slot không còn trống: không tạo lịch, đề xuất đóng là không còn hiệu lực. Không mời thêm nếu slot không còn trống. | Q28 |
| **WL-BR-31** | Lúc phản hồi mà người được đề xuất không còn trong danh sách chờ, hoặc đã có lịch trùng giờ, hoặc slot không còn dành cho đề xuất này: không nhận chấp nhận, không tạo lịch, đề xuất đóng. Slot nếu vẫn trống thì mời người tiếp. Bấm từ chối thì vẫn là từ chối, rồi xét người tiếp nếu slot còn trống. | Q35 |

### Xung đột lịch

| Mã | Quy tắc | Nguồn |
| --- | --- | --- |
| **WL-BR-32** | Xung đột lịch của chức năng này gồm ba việc: một slot chỉ một lịch đang hoạt động; người được xét đang có lịch khác trùng khoảng giờ với slot đang mời; hai người cùng nhận một slot. Trùng giờ ở hai bác sĩ nằm trong tập này, và chỉ lúc chọn người chờ cùng lúc chấp nhận đề xuất. Luật này không lấy từ câu cấm trùng giờ trong đề bài. | Q30, Q53 |
| **WL-BR-33** | Người đang có lịch khác trùng khoảng giờ với slot đang mời thì lúc chọn không được mời, và lần chọn xét người kế. Nếu tới lúc chấp nhận mới thấy trùng giờ: không nhận, không tạo lịch, không đổi lịch đang có, đề xuất đóng, rồi mời người tiếp nếu slot vẫn trống. | Q31 |
| **WL-BR-34** | Người được xét đang có lịch đang hoạt động ở đúng slot của đề xuất thì không tạo đề xuất mới. Nếu đề xuất đã tồn tại thì đóng lại, không tạo lịch thứ hai. Lịch đang có của họ trên slot đó giữ nguyên. | Q32 |
| **WL-BR-35** | Không khoanh “gần như đồng thời” bằng số giây. Hai bệnh nhân cùng chấp nhận một slot khi slot chưa có lịch đang hoạt động: người được ghi nhận trước thì có lịch; người kia nhận là slot đã có người nhận, đề xuất của người kia đóng, không có lịch. | Q33 |

### Thông báo

| Mã | Quy tắc | Nguồn |
| --- | --- | --- |
| **WL-BR-36** | Tin gửi cho bệnh nhân liên quan và cho nhân viên, trong MedBook, khi đã đăng nhập. Không SMS, không email, không nối hệ thống bệnh viện bên ngoài. Đầy đủ nghĩa là đúng người, đúng việc, và có đủ mục bắt buộc của việc đó. Mỗi việc dưới đây có đúng một tin, đúng vai. Có đề xuất mới: bệnh nhân nhận đủ nội dung WL-BR-18, nhân viên thấy đã mời ai. Chấp nhận: bệnh nhân thấy lịch đã đặt chờ xác nhận, nhân viên thấy lịch mới. Từ chối, quá hạn hoặc bị thu hồi: bệnh nhân thấy đề xuất đã kết thúc và kết cục, nhân viên thấy đã sang ai hoặc đã dừng. Hết người hoặc không có ai phù hợp: chỉ nhân viên thấy. Gửi đề xuất và tin là việc mới, chưa có sẵn trong hệ thống. | Q36, Q39, Q41, Q42, Q51 |
| **WL-BR-37** | Bác sĩ không thao tác và không nhận tin. Tên và chuyên khoa của bác sĩ chỉ là nội dung trên slot, trên lịch và trên đề xuất. Không gửi tin cho bác sĩ khi xác nhận lịch, cũng không khi nhận đề xuất. | Q37, Q54 |
| **WL-BR-38** | Khi tin của một đề xuất đang trong hạn gửi không thành công: đề xuất vẫn trong hạn, vẫn tính giờ, không chuyển lượt. Nhân viên thấy là tin chưa tới bệnh nhân. Bệnh nhân không có tin lỗi riêng. Bệnh nhân vào MedBook vẫn thấy đề xuất và vẫn trả lời được trong hạn. Gửi lại được. Hạn không tính lại từ đầu. | Q34 |

### Ngoài việc của chức năng này

| Mã | Quy tắc | Nguồn |
| --- | --- | --- |
| **WL-BR-39** | Danh sách chờ là việc mới. Việc quầy đang làm bằng sổ và điện thoại không phải năng lực MedBook đang có. Chức năng này không sửa hồ sơ bệnh nhân, không thêm hoặc sửa bác sĩ, và không đổi lịch. Nhân viên không có quyền đổi lịch trên một đề xuất. Không lấy “lịch chờ xác nhận” làm một chỉ số dashboard đang có. Việc mới đi qua chỗ giữ luật, không đi thẳng như bốn endpoint chỉ đọc hiện có, và không sửa bốn endpoint đó. | Q40, Q48, Q49, Q50, Q55, Q56, Q57 |

### Thước đo đã trả lời — không cấp mã thao tác

Q39 không thêm một quy tắc thao tác ngoài các mã trên. Quản lý linh hoạt: với một slot hủy còn đủ 30 phút, hệ thống tự đưa một đề xuất đầu tiên theo WL-BR-13, không cần nhân viên bấm; nhân viên làm khi thêm người, đổi mức, trả lời thay, chỉ người, bỏ qua hoặc dừng. Phù hợp nhất: người được mời là người đúng thứ tự WL-BR-13. Thông báo đầy đủ: mỗi việc ở WL-BR-36 có đúng một tin trong ứng dụng, đúng vai, đủ nội dung bắt buộc. Không có ngưỡng phần trăm slot được lấp. Không có hạn giờ cho thao tác của nhân viên.
