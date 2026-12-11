Trạng thái: Đã trả lời, chờ đối chiếu

# Quản lý linh hoạt danh sách chờ — Nhật ký làm rõ

> **Bước:** A2 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Nguồn:** `context/yeu-cau-chuc-nang-moi.md`, `specs/features/waitlist/brief.md`, `context/boi-canh-chung/01-pham-vi-va-boi-canh.md`, `02-quy-tac-nghiep-vu.md`, `08-khoang-trong.md`, `specs/features/waitlist/01-requirements/business-problem.md`, `business-rules.md`
> **Người trả lời:** tổ điều phối lịch khám (bên nêu yêu cầu), sau khi hỏi lại quầy. Ngày trả lời: 2026-12-08.
> Cột câu trả lời là lời bên bệnh viện. Chưa viết thành quy tắc có mã. Giả định ở `business-problem.md` mục 11 không được dùng làm quy tắc. Chỗ câu trả lời khác giả định thì lấy câu trả lời.

Q01–Q57: Status = `Answered`.

---

## 1. Câu hỏi

### Kích hoạt

### Q01

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Tập sự kiện làm một slot được đưa vào việc chọn bệnh nhân trong danh sách chờ. Yêu cầu thô dùng “trống đột ngột” và “trở nên khả dụng” nhưng không liệt kê sự kiện. Ví dụ duy nhất được nêu là bệnh nhân hủy lịch. |
| Câu hỏi | Những sự kiện nào khiến hệ thống chọn người trong danh sách chờ? Bệnh nhân hủy lịch đang chờ xác nhận, nhân viên hủy, nhân viên mở lại slot đã chặn, nhân viên thêm slot mới, và các sự kiện khác — sự kiện nào thuộc tập đó? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa có tập sự kiện thì chưa có mốc bắt đầu của chức năng. Quy tắc kích hoạt và điều kiện When của đường này chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (quy tắc kích hoạt). A3 chưa ghi được điều kiện bắt đầu. A4 chưa có When cho đường kích hoạt. |
| Status | Answered |
| Câu trả lời | Chỉ khi một lịch đang hiệu lực bị hủy. Bệnh nhân hủy hay nhân viên hủy đều tính. Thêm slot mới thì không. Mở lại slot đang chặn thì không. Hai việc đó quầy làm có chủ đích, giờ đó để người đặt bình thường, không gọi danh sách chờ. |

### Q02

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Hủy lịch đã xác nhận có thuộc tập sự kiện ở Q01 hay không. HT-BR-09 đang cho hủy cả lịch đã đặt và lịch đã xác nhận. Ý định của việc hủy lịch đã xác nhận chưa được tài liệu ghi (HT-GAP-19, lệch Q46). |
| Câu hỏi | Khi bệnh nhân hoặc nhân viên hủy một lịch đã xác nhận, việc chọn người trong danh sách chờ có chạy không? |
| Vì sao cần trả lời trước khi viết tiếp | Gộp mọi lần hủy vào một đường sẽ mở phạm vi kích hoạt ra ngoài ví dụ trong yêu cầu thô. Tách riêng thì đường hủy lịch đã xác nhận cần một kết quả riêng. Cả hai cách đều chưa có căn cứ. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (phạm vi kích hoạt khi hủy lịch đã xác nhận). A3 và A4 của đường hủy lịch đã xác nhận. |
| Status | Answered |
| Câu trả lời | Có. Hủy lịch đã xác nhận cũng để trống suất, và cũng phải tìm người thế. Bên tôi không tách hai loại hủy. |

### Q03

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Slot ở quá khứ, slot đã qua giờ bắt đầu, và slot còn ít thời gian trước giờ khám có được đưa vào việc chọn người hay không. Hiện trạng vẫn đặt được slot quá khứ (HT-GAP-04). Nguồn chưa có mốc “quá sát giờ”. Múi giờ dùng để so với giờ khám nằm ở Q17. |
| Câu hỏi | Slot có ngày trong quá khứ, slot đã qua giờ bắt đầu, và slot còn một khoảng trước giờ khám: khoảng nào còn được đưa vào danh sách chờ? Nếu có ngưỡng thời gian tối thiểu trước giờ khám, ngưỡng đó là bao lâu và tính từ mốc nào? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa có ngưỡng thì mọi slot trống đều có thể bị viết thành đầu vào hợp lệ. Tiêu chí chấp nhận cho slot quá giờ chưa có Then. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (slot nào được đưa vào chọn người). A4 cho slot quá khứ, slot đã qua giờ, và slot sát giờ khám. |
| Status | Answered |
| Câu trả lời | Slot có ngày trong quá khứ, hoặc đã qua giờ bắt đầu, thì không mời ai. Mỗi lần định gửi đề xuất phải còn ít nhất 30 phút trước giờ bắt đầu. Dưới 30 phút thì không gửi lượt đó. Tính theo giờ Việt Nam, so với giờ bắt đầu của slot. Không gửi được thì suất để trống cho người đặt thường. |

### Danh sách chờ — ai được làm

### Q04

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Đối tượng mà một bệnh nhân đang chờ, và việc nghiệp vụ nào làm bệnh nhân có mặt trong danh sách chờ. Yêu cầu thô nói “danh sách chờ” nhưng không nói người đó chờ một bác sĩ, một chuyên khoa, một khung giờ, hay một đối tượng khác. |
| Câu hỏi | Một dòng chờ hướng tới đối tượng nào? Bệnh nhân có mặt trong danh sách bằng việc nghiệp vụ nào? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa biết đối tượng chờ thì tiêu chí “phù hợp chuyên khoa / bác sĩ” không có cái để so. Story “vào danh sách chờ” chưa có việc quan sát được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (điều kiện có mặt trong danh sách). A3 của bệnh nhân và của nhân viên về việc vào danh sách. A4 của đường ghi nhận chờ. |
| Status | Answered |
| Câu trả lời | Một dòng chờ là một bệnh nhân chờ một đích. Đích là một bác sĩ, hoặc một chuyên khoa nếu họ nhận bác sĩ nào trong khoa cũng được. Họ vào danh sách bằng cách tự đăng ký, hoặc nhờ quầy ghi giúp khi gọi điện. |

### Q05

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Ai được đưa một bệnh nhân vào danh sách chờ, và ai được gỡ bệnh nhân đó ra. Nguồn chưa phân việc này cho bệnh nhân, cho nhân viên, hay cho cả hai. |
| Câu hỏi | Ai được ghi một bệnh nhân vào danh sách chờ? Ai được gỡ một dòng chờ? Người không thuộc nhóm đó thực hiện cùng việc thì kết quả gì? |
| Vì sao cần trả lời trước khi viết tiếp | Story cần một actor được phép làm việc này. Đường người không được phép chưa có kết quả. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 (actor của việc vào và ra danh sách). Phần 2 `business-rules.md` (quyền ghi và quyền gỡ). A4 cho đường được phép và đường không được phép. |
| Status | Answered |
| Câu trả lời | Bệnh nhân tự ghi và tự gỡ dòng của mình. Nhân viên ghi giúp và gỡ bất kỳ dòng nào. Người khác làm thì không được: dòng không đổi, họ nhận lời là không đủ quyền. |

### Q06

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Thông tin nghiệp vụ bắt buộc để một bệnh nhân được coi là đang chờ, và kết quả khi thông tin đó thiếu hoặc không hợp lệ. Nguồn chưa liệt kê thông tin bắt buộc và chưa nói việc ghi nhận kết thúc ra sao. |
| Câu hỏi | Những thông tin nào phải có thì một dòng chờ được ghi nhận? Khi thiếu thông tin đó, hoặc thông tin không thuộc tập giá trị hợp lệ, dòng chờ và thao tác ghi nhận kết thúc thế nào? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa có tập hợp lệ thì dữ liệu sai có thể bị viết thành một dòng chờ hợp lệ, hoặc bị viết thành một lỗi không có căn cứ. A4 của dữ liệu không hợp lệ chưa có Then. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (điều kiện ghi nhận một dòng chờ). A4 cho dữ liệu dòng chờ thiếu hoặc không hợp lệ. |
| Status | Answered |
| Câu trả lời | Phải có bệnh nhân và đúng một đích (một bác sĩ hoặc một chuyên khoa, không ghi cả hai trên cùng một dòng). Mức ưu tiên không bắt buộc lúc bệnh nhân tự ghi: để trống thì là Thường. Thiếu bệnh nhân, thiếu đích, ghi cả hai đích, hoặc đích không có thật: không tạo dòng, báo cho người đang thao tác biết thiếu hoặc sai cái gì. |

### Q07

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Một bệnh nhân có được có nhiều dòng chờ cùng lúc hay không, và kết quả khi ghi thêm một dòng trùng đối tượng chờ đang còn. “Trùng” chưa có khóa nghiệp vụ vì đối tượng chờ nằm ở Q04. |
| Câu hỏi | Một bệnh nhân có được đứng ở nhiều dòng chờ cùng lúc không? Khi cùng bệnh nhân được ghi thêm một lần nữa cho cùng đối tượng chờ đang còn, lần ghi sau kết thúc thế nào với từng dòng? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa có quy tắc trùng thì việc chọn “một người” có thể đếm một bệnh nhân nhiều lần, hoặc chặn một lần ghi thứ hai, mà cả hai đều chưa được chốt. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (số dòng chờ của một người và lần ghi trùng). A4 cho đường trùng dòng chờ. |
| Status | Answered |
| Câu trả lời | Được chờ nhiều đích khác nhau cùng lúc. Cùng một đích mà còn dòng thì không ghi thêm. Lần sau bị từ chối, dòng cũ giữ nguyên, không đổi mốc bắt đầu chờ. |

### Q08

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Ai được xem danh sách chờ, và ai được xem một đề xuất. Nguồn chưa nói bệnh nhân thấy những dòng nào, nhân viên thấy những gì, và người không liên quan có thấy không. |
| Câu hỏi | Ai được xem danh sách chờ? Ai được xem nội dung một đề xuất? Bệnh nhân có thấy dòng chờ và đề xuất của bệnh nhân khác không? |
| Vì sao cần trả lời trước khi viết tiếp | Story xem danh sách chưa có actor. Đường xem của người không được phép chưa có kết quả. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 (actor của việc xem). Phần 2 `business-rules.md` (phạm vi nhìn thấy). A4 cho đường được xem và đường không được xem. |
| Status | Answered |
| Câu trả lời | Nhân viên xem mọi dòng chờ và mọi đề xuất. Bệnh nhân chỉ xem dòng và đề xuất của chính mình, không xem của người khác. Chưa đăng nhập thì không xem. |

### Tiêu chí chọn — từ chưa đo được

### Q09

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Nghĩa của “mức độ ưu tiên y tế”: tập giá trị, nguồn dữ liệu, và ai được gán. Hồ sơ bệnh nhân hiện chỉ có tên và số điện thoại (HT-ENT-01, lệch Q43). Nguồn chưa có thang ưu tiên. |
| Câu hỏi | Mức độ ưu tiên y tế là tập giá trị nào? Giá trị đó lấy từ đâu? Ai được gán hoặc đổi giá trị đó cho một bệnh nhân? |
| Vì sao cần trả lời trước khi viết tiếp | “Ưu tiên y tế” chưa đo được nên chưa xếp được người này trước người kia. Quy tắc chọn người chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (tiêu chí ưu tiên y tế). A3 và A4 của việc chọn người theo ưu tiên. |
| Status | Answered |
| Câu trả lời | Ba mức: Khẩn, Ưu tiên, Thường. Khẩn cao nhất. Ghi trên dòng chờ, không ghi vào hồ sơ bệnh nhân. Nhân viên được gán và được đổi. Bệnh nhân không tự đặt Khẩn hay Ưu tiên. Tự đăng ký thì là Thường. |

### Q10

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi mức ưu tiên y tế thiếu, hoặc không thuộc tập giá trị hợp lệ ở Q09. Nguồn chưa nói lúc nào giá trị này được ghi, và chưa nói việc chọn người kết thúc ra sao trong hai trường hợp đó. |
| Câu hỏi | Khi bệnh nhân đang được xét mà mức ưu tiên y tế thiếu, hoặc giá trị không thuộc tập hợp lệ, người đó và việc chọn người kết thúc thế nào? |
| Vì sao cần trả lời trước khi viết tiếp | Đây là dữ liệu không hợp lệ của đúng tiêu chí yêu cầu thô đã nêu. Chưa có kết quả thì Then của đường này chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (ưu tiên không hợp lệ). A4 cho đường ưu tiên thiếu hoặc ngoài tập giá trị. |
| Status | Answered |
| Câu trả lời | Lúc chọn người, dòng đang là Thường, Ưu tiên hoặc Khẩn thì xét bình thường. Thiếu mức thì coi là Thường, vẫn xét. Giá trị không thuộc ba mức thì bỏ qua dòng đó trong lần chọn này, xét người hợp lệ kế tiếp. Dòng lỗi vẫn nằm đó để nhân viên sửa. Không dừng cả lần chọn chỉ vì một dòng hỏng. |

### Q11

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Cách tính “thời gian chờ”: mốc bắt đầu, mốc kết thúc, đơn vị dùng để so sánh hai người. Yêu cầu thô nêu tiêu chí này nhưng không có mốc. |
| Câu hỏi | Thời gian chờ của một bệnh nhân tính từ sự kiện nào đến sự kiện nào? Hai người được so bằng đơn vị nào? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa có mốc thì “chờ lâu hơn” không phân được thứ tự. Tiêu chí này chưa thành quy tắc. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (cách tính thời gian chờ). A4 cho việc xếp hai người theo thời gian chờ. |
| Status | Answered |
| Câu trả lời | Từ lúc dòng chờ được ghi nhận đến lúc đang so để chọn người. Tính bằng phút, làm tròn xuống. Gỡ rồi đăng ký lại thì tính từ lần ghi mới. Chênh nhau dưới một phút thì coi bằng nhau. |

### Q12

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | “Sự phù hợp chuyên khoa / bác sĩ” so với dữ liệu nào. Hồ sơ bệnh nhân chưa có chuyên khoa mong muốn (HT-ENT-01, lệch Q43). Nguồn chưa nói người không khớp còn được xét hay bị loại. |
| Câu hỏi | Sự phù hợp được so giữa dữ liệu nào của bệnh nhân và dữ liệu nào của slot, bác sĩ, hoặc chuyên khoa? Khi không khớp, người đó còn nằm trong tập được xét không? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa có phép so thì “phù hợp” không loại được người, cũng không xếp được người. Quy tắc chọn người chưa đủ các tiêu chí yêu cầu thô đã nêu. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (điều kiện phù hợp). A3 và A4 của việc chọn theo chuyên khoa hoặc bác sĩ. |
| Status | Answered |
| Câu trả lời | So đích trên dòng chờ với suất. Dòng chờ một bác sĩ thì chỉ khớp suất của đúng bác sĩ đó. Dòng chờ một chuyên khoa thì khớp suất của bác sĩ thuộc chuyên khoa đó. Không khớp thì không nằm trong tập được xét. Hồ sơ bệnh nhân không có chuyên khoa mong muốn. Cái cần so nằm trên dòng chờ. |

### Q13

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Nghĩa đo được của “phù hợp nhất”, thứ tự giữa mức ưu tiên y tế, thời gian chờ và sự phù hợp, và kết quả khi nhiều người bằng nhau theo mọi tiêu chí đã chốt. Yêu cầu thô nêu ba yếu tố nhưng không xếp thứ tự. |
| Câu hỏi | Khi ba yếu tố không cùng chỉ một người, yếu tố nào được xét trước? Khi nhiều người bằng nhau theo đúng các tiêu chí đã chốt, ai được chọn? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa có thứ tự và chưa có cách xử lý hòa thì “một bệnh nhân phù hợp nhất” không ra được một người. Quy tắc chọn chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (thứ tự chọn và trường hợp hòa). A4 cho đường nhiều ứng viên và đường hòa. |
| Status | Answered |
| Câu trả lời | Loại người không khớp trước. Trong những người còn lại: Khẩn trước, rồi Ưu tiên, rồi Thường. Cùng mức thì ai chờ nhiều phút hơn thì trước. Vẫn hòa thì ai được ghi nhận sớm hơn. Vẫn cùng thời điểm thì lấy mã bệnh nhân nhỏ hơn, để luôn ra một người. |

### Q14

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi không có người phù hợp, hoặc danh sách chờ không có dòng nào. Nguồn chưa nói slot và từng bên ra sao. |
| Câu hỏi | Khi không có bệnh nhân phù hợp, hoặc danh sách chờ đang rỗng, slot đó ở trạng thái nghiệp vụ nào, và bệnh nhân, nhân viên, các bên khác nhận được kết quả gì? |
| Vì sao cần trả lời trước khi viết tiếp | Đường kích hoạt không có ứng viên chưa có kết quả cuối. Story và tiêu chí của đường rỗng chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (danh sách rỗng và không người phù hợp). A4 cho hai đường này. |
| Status | Answered |
| Câu trả lời | Suất giữ còn trống, người khác đặt bình thường được. Không gửi đề xuất. Nhân viên thấy ghi chú ở suất đó: không có người chờ phù hợp. Bệnh nhân trong danh sách không nhận tin. |

### Đề xuất và phản hồi

### Q15

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Nội dung một đề xuất gửi cho bệnh nhân. Nguồn chưa liệt kê thông tin bắt buộc trên đề xuất, và chưa nói đề xuất có mang hình thức khám hay không. |
| Câu hỏi | Đề xuất gửi cho bệnh nhân gồm những thông tin nào là bắt buộc? Đề xuất có mang hình thức khám hay không? |
| Vì sao cần trả lời trước khi viết tiếp | “Nhận đề xuất” chưa có nội dung quan sát được. Tiêu chí của việc gửi và việc đọc một đề xuất chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 (việc nhận đề xuất). A4 cho nội dung đề xuất. Phần 2 `business-rules.md` nếu quy tắc cần các thông tin đó. |
| Status | Answered |
| Câu trả lời | Bắt buộc có: tên bệnh nhân, tên bác sĩ, chuyên khoa, ngày khám, giờ bắt đầu, giờ kết thúc, hình thức khám, và thời điểm hết hạn trả lời. Có hình thức khám, lấy đúng hình thức của lịch vừa hủy. Bệnh nhân không đổi hình thức lúc nhận. |

### Q16

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi hình thức khám trên đề xuất, nếu đề xuất có hình thức, không phải trực tiếp và không phải online. Trên đường đặt lịch hiện có, mọi giá trị hình thức khác bị đổi thành trực tiếp (HT-BR-06, HT-GAP-09). Nguồn chưa nói đề xuất có theo cách đó hay không. |
| Câu hỏi | Nếu đề xuất có hình thức khám: giá trị nào là hợp lệ, và giá trị khác thì đề xuất cùng lần phản hồi kết thúc thế nào? Nếu đề xuất không có hình thức khám, câu này cần được ghi là không áp dụng. |
| Vì sao cần trả lời trước khi viết tiếp | Giá trị hình thức lạ đang bị đổi âm thầm trên đường đặt lịch. Chưa có kết quả riêng thì chức năng mới chưa có Then cho dữ liệu hình thức không hợp lệ. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (hình thức khám của đề xuất). A4 cho hình thức không hợp lệ. |
| Status | Answered |
| Câu trả lời | Hợp lệ chỉ có trực tiếp và online. Giá trị khác thì không gửi đề xuất, không tạo lịch, suất để trống, nhân viên thấy là hình thức không hợp lệ. Không tự sửa thành trực tiếp. Câu này có áp dụng. |

### Q17

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Giá trị của “X phút”, sự kiện làm hạn bắt đầu chạy, và múi giờ chuẩn để tính hạn cũng như để so với giờ khám. PostgreSQL và ứng dụng đang chạy UTC; ngày và giờ của slot không kèm múi giờ (HT-GAP-23). Nguồn chưa chọn múi giờ. |
| Câu hỏi | X là bao nhiêu phút? Hạn tính từ sự kiện nào? Múi giờ nào là mốc để tính hạn và để so sánh với ngày giờ của slot? |
| Vì sao cần trả lời trước khi viết tiếp | “X phút” chưa phải một số. Chưa có mốc bắt đầu và múi giờ thì quá hạn không xác định được. Quy tắc hạn phản hồi chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (hạn phản hồi). A4 cho đường còn hạn và đường quá hạn. |
| Status | Answered |
| Câu trả lời | 15 phút. Tính từ lúc đề xuất được tạo. Giờ Việt Nam (UTC+7) cho cả hạn và cho giờ trên suất. |

### Q18

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Ai được phản hồi một đề xuất. Nguồn chưa nói chỉ bệnh nhân được chọn, nhân viên được phản hồi thay, hay cả hai. Kết quả khi người không được phép gửi phản hồi cũng chưa có. |
| Câu hỏi | Ai được chấp nhận hoặc từ chối một đề xuất? Nhân viên có được phản hồi thay bệnh nhân không? Người không được phép gửi phản hồi thì đề xuất kết thúc thế nào? |
| Vì sao cần trả lời trước khi viết tiếp | Story phản hồi chưa có actor. Đường người không được phép chưa có kết quả. Quyền sở hữu dữ liệu của đề xuất chưa thành quy tắc. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 (actor phản hồi). Phần 2 `business-rules.md` (quyền phản hồi). A4 cho đường được phép và đường không được phép. |
| Status | Answered |
| Câu trả lời | Bệnh nhân được đề xuất thì tự chấp nhận hoặc từ chối được. Nhân viên được trả lời thay khi bệnh nhân gọi quầy. Kết quả giống bệnh nhân tự bấm, và phải nhận ra là nhân viên trả lời thay. Người khác gửi thì đề xuất không đổi, họ nhận là không đủ quyền. |

### Q19

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi phản hồi không phải một lựa chọn đã được định nghĩa, hoặc thiếu phần bắt buộc của phản hồi. Nguồn mới nêu chấp nhận, từ chối và không phản hồi. |
| Câu hỏi | Khi phản hồi không thuộc các lựa chọn đã được chốt, hoặc thiếu thông tin bắt buộc, đề xuất có đổi trạng thái không, và người gửi nhận kết quả gì? |
| Vì sao cần trả lời trước khi viết tiếp | Đây là dữ liệu phản hồi không hợp lệ. Chưa có kết quả thì Then của đường này chưa viết được, và một phản hồi lạ có thể bị viết thành từ chối hoặc thành chấp nhận. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (phản hồi không hợp lệ). A4 cho đường phản hồi sai hoặc thiếu. |
| Status | Answered |
| Câu trả lời | Chỉ nhận đúng hai lựa chọn: chấp nhận hoặc từ chối. Thiếu, hoặc gửi cái khác: đề xuất không đổi, vẫn đang chờ. Người gửi nhận là phản hồi không hợp lệ. Không suy ra thành từ chối hay chấp nhận. |

### Q20

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi bệnh nhân chấp nhận một đề xuất còn trong hạn. Nguồn chưa nói đề xuất đổi ra sao, slot đổi ra sao, và việc chấp nhận có tạo lịch hẹn hay không. |
| Câu hỏi | Khi người được phép chấp nhận trong hạn, điều gì xảy ra với đề xuất đó và với slot? Việc chấp nhận có tạo lịch hẹn không, và nếu có thì lịch đó ở trạng thái nào, thuộc về ai, hình thức khám là gì? |
| Vì sao cần trả lời trước khi viết tiếp | Đường chính của đề xuất chưa có kết quả cuối. Chấp nhận chưa được ghi thành đặt lịch theo HT-BR-06, và cũng chưa được ghi thành một kết quả khác. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (kết quả chấp nhận). A3 và A4 của đường chấp nhận. |
| Status | Answered |
| Câu trả lời | Đề xuất thành đã chấp nhận. Tạo một lịch của đúng bệnh nhân đó, trạng thái đã đặt và đang chờ nhân viên xác nhận, hình thức đúng như trên đề xuất. Suất chuyển sang đã đặt. Gỡ dòng chờ đúng đích vừa được đáp. Dòng chờ đích khác của họ vẫn còn. |

### Từ chối, quá hạn, trùng

### Q21

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi bệnh nhân từ chối, ngoài câu “chuyển sang bệnh nhân tiếp theo”. Nguồn chưa nói đề xuất của người từ chối, dòng chờ của người đó, việc họ có được xét lại, “người tiếp theo” là ai, có cần lý do từ chối hay không, và từ chối lúc đề xuất không còn đang chờ thì ra sao. |
| Câu hỏi | Khi từ chối còn trong hạn: đề xuất, dòng chờ, và quyền được xét lại của người đó ra sao? “Bệnh nhân tiếp theo” là người nào? Lý do từ chối có bắt buộc không? Khi từ chối một đề xuất không còn đang chờ, kết quả với người từ chối và với người đang được xét là gì? |
| Vì sao cần trả lời trước khi viết tiếp | Yêu cầu thô mới nói có chuyển người. Các kết quả còn lại của từ chối chưa thành quy tắc, nên Then của đường từ chối chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (từ chối và người tiếp theo). A4 cho đường từ chối trong hạn và đường từ chối khi đề xuất không còn đang chờ. |
| Status | Answered |
| Câu trả lời | Trong hạn mà từ chối: đề xuất thành đã từ chối. Dòng chờ vẫn còn, được xét suất khác, nhưng không xét lại đúng suất này. Không cần lý do. Người tiếp theo là người phù hợp kế tiếp theo thứ tự đã chốt, trừ người đã từ chối hoặc đã quá hạn với chính suất này. Từ chối một đề xuất không còn đang chờ: không đổi đề xuất, không đổi suất, không đụng người đang được xét. Người từ chối nhận là đề xuất đã kết thúc. |

### Q22

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Điều kiện để coi là “không phản hồi”, và kết quả khi quá hạn. Hiện trạng không có tác vụ nền, cron, hay hàng đợi (lệch Q44). Nguồn chưa ghi điều kiện nghiệp vụ thay cho chỗ đó, chưa nói phản hồi đúng thời điểm hết hạn còn trong hạn hay đã quá hạn, và chưa nói đề xuất cùng dòng chờ của người im lặng ra sao. |
| Câu hỏi | Điều kiện nghiệp vụ nào làm một đề xuất thành không phản hồi? Khi điều kiện đó xảy ra, đề xuất, dòng chờ, và người tiếp theo ra sao? Phản hồi đúng tại thời điểm hết hạn còn được tính là trong hạn hay là quá hạn? |
| Vì sao cần trả lời trước khi viết tiếp | “Không phản hồi” chưa có điều kiện quan sát được. Quy tắc quá hạn và Then của đường im lặng chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (quá hạn và không phản hồi). A4 cho đường im lặng và cho phản hồi đúng lúc hết hạn. |
| Status | Answered |
| Câu trả lời | Đã qua thời điểm hết hạn mà chưa có chấp nhận hoặc từ chối hợp lệ thì là không phản hồi. Đúng tại thời điểm hết hạn vẫn còn trong hạn. Qua thời điểm đó là quá hạn. Khi quá hạn: đề xuất thành quá hạn, dòng chờ vẫn còn, không xét lại suất này, rồi mời người tiếp theo cùng cách như từ chối. |

### Q23

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi bệnh nhân chấp nhận sau lúc đề xuất đã hết hạn. Thẻ feature bắt buộc tình huống này. Nguồn chưa nói kết quả với người chấp nhận muộn và với người đang được xét sau họ. |
| Câu hỏi | Khi người được đề xuất chấp nhận sau khi đề xuất đã hết hạn, đề xuất của người đó kết thúc thế nào, và đề xuất của người đang được xét sau họ ra sao? |
| Vì sao cần trả lời trước khi viết tiếp | Tình huống bắt buộc trên thẻ feature chưa có kết quả. Tiêu chí chấp nhận của đường chấp nhận muộn chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (chấp nhận sau hết hạn). A4 cho tình huống trên thẻ feature. |
| Status | Answered |
| Câu trả lời | Không nhận. Đề xuất của họ giữ là quá hạn, không tạo lịch, suất không dành cho họ. Đề xuất của người đang được xét sau, nếu còn trong hạn, giữ nguyên. Người chấp nhận muộn nhận là đã hết hạn. |

### Q24

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi mọi người trong tập được xét đã từ chối hoặc không phản hồi, và không còn chấp nhận nào đang có hiệu lực. Nguồn chưa nói slot và từng bên ra sao. |
| Câu hỏi | Khi danh sách đã được xét hết theo đúng điều kiện đã chốt mà không có chấp nhận còn hiệu lực, slot ở trạng thái nghiệp vụ nào, và bệnh nhân, nhân viên, các bên khác nhận kết quả gì? |
| Vì sao cần trả lời trước khi viết tiếp | Chuỗi “chuyển người tiếp theo” chưa có điểm dừng. Đường hết người chưa có Then. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (hết người). A4 cho đường đã xét hết danh sách. |
| Status | Answered |
| Câu trả lời | Suất về còn trống, đặt thường được. Không tạo lịch. Nhân viên thấy là đã xét hết danh sách, không ai nhận. Những người đã từ chối hoặc quá hạn với suất này không nhận thêm đề xuất cho suất đó. |

### Q25

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Những việc xảy ra không cần thao tác của nhân viên hoặc bệnh nhân, những việc nhân viên vẫn phải làm, và việc nhân viên có được chỉ định một người, bỏ qua một người, hoặc dừng chuỗi chuyển người hay không. Yêu cầu thô nói “tự động xác định” nhưng không liệt kê việc còn lại của người. |
| Câu hỏi | Việc nào của chức năng này xảy ra không cần thao tác người? Việc nào nhân viên vẫn làm? Nhân viên có được chọn một bệnh nhân cụ thể, bỏ qua một người đang tới lượt, hoặc dừng việc chuyển sang người tiếp theo không? |
| Vì sao cần trả lời trước khi viết tiếp | “Tự động” chưa đo được bằng danh sách việc có người và việc không có người. Story của nhân viên chưa phân được việc được làm và việc không được làm. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 (việc của nhân viên trên danh sách chờ và trên chuỗi đề xuất). Phần 2 `business-rules.md` (quyền can thiệp của nhân viên). A4 cho đường nhân viên chọn tay, bỏ qua, và dừng. |
| Status | Answered |
| Câu trả lời | Tự chạy khi có hủy: chọn người, gửi đề xuất, hết hạn hoặc từ chối thì sang người sau, chấp nhận thì tạo lịch. Nhân viên vẫn thêm, gỡ, đổi mức ưu tiên, xem, và trả lời thay. Trên đúng suất đang mời, nhân viên được chỉ một người hợp lệ để mời trước, được bỏ qua người đang tới lượt (người đó không nhận suất này, dòng chờ vẫn còn), và được dừng hẳn. Dừng thì thu hồi đề xuất đang chờ, bệnh nhân thấy đề xuất không còn, không tính là từ chối, dòng chờ của họ vẫn còn, suất về trống. Chỉ được chỉ người còn hợp lệ: đúng đích, không trùng giờ, không đang giữ đề xuất khác, và suất còn đủ 30 phút. Người không hợp lệ thì không gửi, báo quầy lý do. Không mở chuỗi cho slot mới hoặc slot vừa mở chặn. |

### Q26

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Một bệnh nhân có thể đồng thời là người được đề xuất của nhiều đề xuất chưa kết thúc hay không, và kết quả khi một đề xuất mới nhắm tới người đang còn đề xuất khác. |
| Câu hỏi | Một bệnh nhân có được nằm trên nhiều đề xuất chưa kết thúc cùng lúc không? Khi một đề xuất mới nhắm tới người đang còn đề xuất khác, từng đề xuất kết thúc thế nào? |
| Vì sao cần trả lời trước khi viết tiếp | Đây là trường hợp trùng đề xuất trên cùng một người. Chưa có kết quả thì quy tắc “một lượt” chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (số đề xuất chưa kết thúc của một người). A4 cho đường trùng đề xuất. |
| Status | Answered |
| Câu trả lời | Không. Một người chỉ một đề xuất chưa kết thúc. Suất mới chọn trúng người đang còn đề xuất khác thì bỏ qua họ, xét người kế. Đề xuất cũ giữ nguyên đến khi họ trả lời, hết hạn, hoặc bị thu hồi. |

### Q27

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Trạng thái của slot trong lúc đề xuất chưa kết thúc, đối với luồng đặt lịch đang có. HT-BR-05 và HT-BR-12 đang cho thấy và đặt slot còn trống. Nguồn chưa nói một đề xuất đang chờ có đổi điều đó không, và đề xuất ra sao nếu người khác đặt được slot. |
| Câu hỏi | Khi một đề xuất chưa kết thúc, slot đó còn được bệnh nhân khác nhìn thấy và đặt theo luật hiện tại không? Nếu người khác đặt slot đó bằng luồng đặt lịch đang có, đề xuất đang chờ kết thúc thế nào với người được đề xuất? |
| Vì sao cần trả lời trước khi viết tiếp | Chưa có kết quả thì một đề xuất đang chờ có thể bị viết thành đã giữ slot, hoặc bị viết thành không giữ slot. Cả hai đều chưa được chốt. Đường slot bị đặt bởi người khác chưa có Then. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (slot trong lúc đề xuất chưa kết thúc). A4 cho đường người khác đặt slot đó. |
| Status | Answered |
| Câu trả lời | Đang có đề xuất chưa kết thúc thì suất đó không hiện là giờ trống và không đặt được theo luồng đặt lịch thường. Nếu người khác vẫn đặt được suất đó, đề xuất đang chờ kết thúc ngay, không tạo thêm lịch. Người được mời nhận là khung giờ không còn. Không mời người chờ tiếp vì suất đã có chủ. |

### Dữ liệu không hợp lệ và xung đột

### Q28

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi đề xuất hoặc dòng chờ trỏ tới slot, bác sĩ, chuyên khoa, hoặc bệnh nhân không tồn tại, hoặc khi slot không còn ở trạng thái còn trống theo luật hiện hành. Nguồn chưa nói lần chọn người và lần phản hồi kết thúc ra sao. |
| Câu hỏi | Khi tham chiếu không tồn tại, hoặc slot không còn trống, việc chọn người kết thúc thế nào, và một phản hồi tới đề xuất đó kết thúc thế nào? |
| Vì sao cần trả lời trước khi viết tiếp | Đây là dữ liệu tham chiếu không hợp lệ. Chưa có kết quả thì Then của đường này chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (tham chiếu không tồn tại và slot không còn trống). A4 cho hai đường này. |
| Status | Answered |
| Câu trả lời | Lúc chọn: slot, bác sĩ, chuyên khoa hoặc bệnh nhân không có thật, hoặc slot không còn trống để giữ cho đề xuất, thì không chọn ai, không tạo đề xuất, nhân viên thấy lý do. Phản hồi tới đề xuất đã trỏ nhầm hoặc slot không còn trống: không tạo lịch, đề xuất đóng là không còn hiệu lực, không mời thêm nếu slot không còn trống. |

### Q29

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi một slot được đưa vào việc chọn người có giờ kết thúc trước giờ bắt đầu, hoặc chồng giờ với slot khác của cùng bác sĩ. Hiện trạng đang cho tồn tại các slot đó (HT-GAP-05). Nguồn chưa nói việc chọn người xử lý các slot này ra sao. |
| Câu hỏi | Slot có giờ kết thúc trước giờ bắt đầu, hoặc chồng giờ với slot khác của cùng bác sĩ, có được đưa vào việc chọn người không? Nếu được đưa vào, thứ tự chờ và phép so giờ kết thúc thế nào? Nếu không được đưa vào, các bên nhận kết quả gì? |
| Vì sao cần trả lời trước khi viết tiếp | Dữ liệu slot không hợp lệ đã có thể tồn tại. Chưa có kết quả thì một phép so giờ của chức năng mới chưa có Then. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (slot có giờ không hợp lệ hoặc chồng giờ). A4 cho các slot này. |
| Status | Answered |
| Câu trả lời | Không đưa vào chọn người. Không gửi đề xuất. Nhân viên thấy suất không hợp lệ vì giờ ngược hoặc chồng giờ. Danh sách chờ không đổi. Người bệnh không nhận tin. |

### Q30

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Các trường hợp nằm trong “xung đột lịch”. HT-BR-07 chỉ nói một slot có một lịch đang hoạt động. HT-GAP-03: một bệnh nhân vẫn có thể có hai lịch trùng giờ ở hai bác sĩ. Đề bài WB-2 ghi một luật cấm trùng giờ mà hệ thống không có (lệch Q53). Nguồn của chức năng này chưa chọn các trường hợp. |
| Câu hỏi | “Xung đột lịch” của chức năng này gồm những trường hợp nào? Trường hợp một bệnh nhân có hai lịch trùng giờ ở hai bác sĩ có nằm trong tập đó không? |
| Vì sao cần trả lời trước khi viết tiếp | “Xử lý xung đột” chưa có danh sách trường hợp, nên chưa viết được quy tắc xung đột và chưa viết được Then. Luật cấm trùng giờ của đề bài WB-2 chưa phải luật của chức năng này. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (tập trường hợp xung đột). A3 và A4 của đường xung đột lịch. |
| Status | Answered |
| Câu trả lời | Gồm ba việc: một suất chỉ một lịch đang hoạt động; người được xét đang có lịch khác trùng khoảng giờ với suất đang mời; hai người cùng nhận một suất. Trùng giờ ở hai bác sĩ có nằm trong tập này, nhưng chỉ lúc chọn người chờ và lúc chấp nhận đề xuất. Luồng đặt lịch thường giữ như hiện tại. Không dời lịch cũ. |

### Q31

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi bệnh nhân được đề xuất đang có lịch khác trùng khoảng giờ. Hiện trạng không có đổi lịch (CTX-HT-01 §4). Nguồn chưa nói đề xuất và các lịch đang có của người đó ra sao. |
| Câu hỏi | Khi người được đề xuất đang có lịch khác trùng khoảng giờ với slot của đề xuất, đề xuất đó kết thúc thế nào, và lịch đang có có bị đổi không? |
| Vì sao cần trả lời trước khi viết tiếp | Đây là một trường hợp trùng giờ trên cùng bệnh nhân. Chưa có kết quả thì đường này chưa có Then, và đổi lịch chưa được đưa vào hay đưa ra khỏi chức năng bằng một câu đã chốt. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (trùng giờ với lịch khác của cùng bệnh nhân). A4 cho đường này. |
| Status | Answered |
| Câu trả lời | Lúc chọn thì không mời họ, xét người kế. Nếu tới lúc chấp nhận mới thấy trùng giờ: không nhận, không tạo lịch, không đổi lịch đang có, đề xuất đóng, rồi mời người tiếp nếu suất vẫn trống. |

### Q32

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi bệnh nhân được đề xuất đang có lịch đang hoạt động ở chính slot đó. HT-BR-07 chỉ cho một lịch đang hoạt động trên một slot. Nguồn chưa nói đề xuất trong tình huống này ra sao. |
| Câu hỏi | Khi người được đề xuất đang có lịch đang hoạt động ở đúng slot của đề xuất, đề xuất và lịch đó kết thúc thế nào? |
| Vì sao cần trả lời trước khi viết tiếp | Đây là trường hợp trùng ngay trên slot được đề xuất. Chưa có kết quả thì Then của đường này chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (bệnh nhân đã có lịch đang hoạt động trên đúng slot). A4 cho đường này. |
| Status | Answered |
| Câu trả lời | Không tạo đề xuất mới. Nếu đề xuất đã lỡ tồn tại thì đóng lại, không tạo lịch thứ hai. Lịch đang có của họ trên suất đó giữ nguyên. |

### Q33

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Khoảng thời gian được gọi là “gần như đồng thời”, và kết quả khi hai bệnh nhân chấp nhận cùng một slot trong khoảng đó. Thẻ feature bắt buộc tình huống này. HT-BR-08 chỉ nói về hai lần đặt lịch trên đường đặt lịch hiện có, chưa nói về hai lần chấp nhận đề xuất. |
| Câu hỏi | Khoảng thời gian nào được tính là gần như đồng thời? Trong khoảng đó, khi hai bệnh nhân chấp nhận cùng một slot, từng người nhận kết quả gì với đề xuất và với slot? |
| Vì sao cần trả lời trước khi viết tiếp | “Gần như đồng thời” chưa có độ dài. Tình huống bắt buộc trên thẻ feature chưa có kết quả từng người, nên Then chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (hai lần chấp nhận cùng một slot). A4 cho tình huống trên thẻ feature. |
| Status | Answered |
| Câu trả lời | Không khoanh bằng số giây. Hai bệnh nhân cùng chấp nhận một suất khi suất chưa có lịch đang hoạt động: người được ghi nhận trước thì có lịch, người kia nhận là suất đã có người nhận, đề xuất của người kia đóng, không có lịch. |

### Q34

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi thông báo gửi không thành công trong lúc đề xuất vẫn đang trong hạn. Thẻ feature bắt buộc tình huống này. Nguồn chưa nói đề xuất, hạn, lượt của người đó, và thông báo ra sao. |
| Câu hỏi | Khi thông báo của một đề xuất đang trong hạn gửi không thành công, đề xuất còn trong hạn không, lượt của người đó có chuyển đi không, và các bên nhìn thấy kết quả gì? |
| Vì sao cần trả lời trước khi viết tiếp | Tình huống bắt buộc trên thẻ feature chưa có kết quả. Chưa có Then thì một lần gửi thất bại có thể bị viết thành hết hạn hoặc thành chuyển người. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (thông báo thất bại khi đề xuất đang trong hạn). A4 cho tình huống trên thẻ feature. |
| Status | Answered |
| Câu trả lời | Đề xuất vẫn trong hạn, vẫn tính giờ, không chuyển lượt. Nhân viên thấy là tin chưa tới bệnh nhân. Bệnh nhân vào hệ thống vẫn thấy đề xuất và vẫn trả lời được trong hạn. Gửi lại được, hạn không tính lại từ đầu. |

### Q35

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Kết quả khi tại lúc phản hồi, điều kiện đã dùng để chọn người đó không còn đúng. Nguồn chưa nói phản hồi đó được tính hay không. |
| Câu hỏi | Khi người được đề xuất phản hồi mà điều kiện đã dùng để chọn họ không còn đúng, phản hồi đó kết thúc thế nào với đề xuất, với slot, và với người đang được xét sau họ? |
| Vì sao cần trả lời trước khi viết tiếp | Đường “điều kiện không còn đúng” là một ngoại lệ cần có mặt trong bộ tiêu chí sau này. Chưa có kết quả thì Then của đường này chưa viết được. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (phản hồi khi điều kiện chọn không còn đúng). A4 cho đường này. |
| Status | Answered |
| Câu trả lời | Lúc phản hồi mà họ không còn trong danh sách chờ, hoặc đã có lịch trùng giờ, hoặc suất không còn dành cho đề xuất này: không nhận chấp nhận, không tạo lịch, đề xuất đóng. Suất nếu vẫn trống thì mời người tiếp. Bấm từ chối thì vẫn là từ chối, rồi xét người tiếp nếu suất còn trống. |

### Thông báo, bác sĩ, người chốt, thước đo

### Q36

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | “Tất cả các bên” gồm những vai nào; kênh thông báo; nội dung tối thiểu của từng loại thông báo; điều kiện để gọi là “thông báo đầy đủ”. Yêu cầu thô dùng các từ này nhưng không đo và không chỉ người nhận. Hệ thống hiện không có thông báo in-app, email, hay SMS (lệch Q41, Q42). |
| Câu hỏi | Thông báo của chức năng này gửi cho những vai nào? Mỗi loại thông báo đi bằng kênh nào và có những nội dung bắt buộc nào? Điều kiện nào thì một thông báo được coi là đầy đủ? |
| Vì sao cần trả lời trước khi viết tiếp | “Đầy đủ” và “tất cả các bên” chưa đo được, chưa chỉ người nhận. Story thông báo chưa có actor nhận, và tiêu chí thông báo chưa có Then. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 (ai nhận thông báo). Phần 2 `business-rules.md` (kênh, nội dung, điều kiện đủ). A4 cho đường thông báo. |
| Status | Answered |
| Câu trả lời | Gửi cho bệnh nhân liên quan và cho nhân viên. Không gửi bác sĩ. Kênh chỉ trong MedBook khi đã đăng nhập. Không nhắn SMS, không email. Đầy đủ nghĩa là đúng người, đúng việc, và có đủ mục bắt buộc của việc đó. Có đề xuất mới: bệnh nhân nhận đủ nội dung đề xuất, nhân viên thấy đã mời ai. Chấp nhận: bệnh nhân thấy lịch đã đặt chờ xác nhận, nhân viên thấy lịch mới. Từ chối, quá hạn hoặc bị thu hồi: bệnh nhân thấy đề xuất đã kết thúc và kết cục, nhân viên thấy đã sang ai hoặc đã dừng. Gửi không thành công: nhân viên thấy; bệnh nhân không có tin riêng nhưng vẫn thấy đề xuất ở chỗ của mình. Hết người hoặc không có ai phù hợp: chỉ nhân viên thấy. |

### Q37

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Bác sĩ có việc phải làm trong chức năng này hay không. Hiện trạng: bác sĩ là dữ liệu, không đăng nhập, không nhận thông báo (CTX-HT-01 §2, §4). Yêu cầu thô không nêu bác sĩ là người thao tác. “Tất cả các bên” chưa chỉ bác sĩ có nằm trong đó hay không (xem Q36). |
| Câu hỏi | Bác sĩ có thao tác nào, hoặc có phải người nhận thông báo nào, trong chức năng này không? |
| Vì sao cần trả lời trước khi viết tiếp | Story chỉ được dùng actor có trong hiện trạng hoặc có trong một câu đã trả lời. Bác sĩ chưa được xác nhận là actor của chức năng này. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 nếu có story với actor bác sĩ. Phần 2 `business-rules.md` nếu có quy tắc giao việc hoặc giao thông báo cho bác sĩ. |
| Status | Answered |
| Câu trả lời | Không. Bác sĩ không bấm gì và không nhận tin. Tên và chuyên khoa của bác sĩ chỉ là nội dung trên suất, trên lịch và trên đề xuất. |

### Q38

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Ai có thẩm quyền trả lời nhật ký này và chốt quy tắc mới. Hệ thống chỉ có vai patient và staff, không có vai quản trị (CTX-HT-01 §2). Nguồn chưa chỉ người được quyền chốt. |
| Câu hỏi | Ai được trả lời các câu trong nhật ký này và chốt quy tắc mới của chức năng? Người đó có phải một vai trong hệ thống hiện tại hay không? |
| Vì sao cần trả lời trước khi viết tiếp | Phần quy tắc mới chỉ được viết từ câu đã có người có thẩm quyền trả lời. Chưa chỉ người đó thì chưa có căn cứ để đổi một câu sang đã trả lời. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Nguồn chưa gắn việc chốt với vai patient hay staff. |
| Bước bị chặn nếu bỏ trống | Việc chốt phần 2 `business-rules.md` và việc đổi Status các câu khác. A3 chưa có căn cứ để thêm actor ngoài patient và staff. |
| Status | Answered |
| Câu trả lời | Tôi trả lời các câu này và chốt quy tắc danh sách chờ. Bệnh viện giao việc đó cho tổ điều phối lịch khám. Tôi không phải vai bệnh nhân hay nhân viên trong hệ thống, cũng không phải một tài khoản mới. Trong hệ thống, quầy vẫn dùng vai nhân viên để làm việc hàng ngày. |

### Q39

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Thước đo để biết các mục tiêu của yêu cầu thô đã đạt. Các từ chưa có quan sát đo được: linh hoạt, phù hợp nhất, đầy đủ. Nguồn không ghi ngưỡng thời gian thao tác của nhân viên, tỷ lệ slot được nhận, hay một thước đo nào khác. |
| Câu hỏi | Quan sát nào cho biết “quản lý linh hoạt”, “phù hợp nhất” và “thông báo đầy đủ” đã đạt? Nếu có ngưỡng số, ngưỡng đó là bao nhiêu và tính trên tập nào? |
| Vì sao cần trả lời trước khi viết tiếp | Mục tiêu ở `business-problem.md` mục 3 và mục 9 còn là ý muốn, chưa phải tiêu chí đo được. A4 chưa có mốc đạt. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A4 cho tiêu chí thành công có thước đo. Phần 2 `business-rules.md` nếu một quy tắc cần ngưỡng số. |
| Status | Answered |
| Câu trả lời | Quản lý linh hoạt: với một suất hủy còn đủ 30 phút, hệ thống tự đưa một đề xuất đầu tiên theo đúng thứ tự, không cần nhân viên bấm. Nhân viên chỉ phải làm khi thêm người, đổi mức, trả lời thay, chỉ người, bỏ qua hoặc dừng. Phù hợp nhất: người được mời là người đúng thứ tự đã chốt, không có điểm số riêng. Thông báo đầy đủ: mỗi việc đã nêu ở câu thông báo có đúng một tin trong ứng dụng, đúng vai, đủ nội dung bắt buộc. Không có ngưỡng phần trăm suất được lấp, không có hạn giờ cho thao tác của nhân viên. |

---

## 2. Lệch giữa tài liệu mô tả và hiện trạng

Mỗi mục dưới đây là một lệch riêng. Căn cứ để viết tiếp là cột câu trả lời, không phải lời giả định.

### Q40

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch L1. Yêu cầu thô nói nhân viên đang gọi điện hoặc nhắn tin cho từng bệnh nhân trong danh sách chờ. Hiện trạng không có danh sách chờ, không có đề xuất, không có hạn tự động (CTX-HT-01 §4). |
| Câu hỏi | Với chức năng này, câu “danh sách chờ” trong yêu cầu thô được hiểu là việc làm ngoài hệ thống, hay được hiểu là một năng lực hệ thống đang có? Căn cứ nào được dùng khi viết tiếp? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, danh sách chờ có thể bị viết thành thứ hệ thống đã có, hoặc bị viết thành chưa từng tồn tại ngoài hệ thống. Cả hai đều chưa được chọn. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3, phần 2 `business-rules.md`, và A4. Ba bước này chưa được lấy “đã có danh sách chờ” làm năng lực đang có. |
| Status | Answered |
| Câu trả lời | Đó là việc quầy đang làm ngoài hệ thống, bằng sổ và điện thoại. MedBook chưa có danh sách chờ. Viết tiếp thì coi là việc phải làm mới, không phải cái hệ thống đang có. |

### Q41

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch L2, phần năng lực. Yêu cầu thô nói hệ thống gửi đề xuất và thông báo đầy đủ cho tất cả các bên. Thẻ feature nói thông báo gửi thất bại trong lúc offer vẫn đếm thời gian. Hiện trạng không có thông báo in-app, email, hay SMS (CTX-HT-01 §4). |
| Câu hỏi | Lời yêu cầu thô và lời thẻ feature về gửi đề xuất và thông báo có được dùng như năng lực hệ thống đang có không? Căn cứ nào được dùng khi viết tiếp? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, gửi đề xuất và thông báo có thể bị viết thành kênh đã có sẵn trong hệ thống. Hiện trạng không ghi kênh đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3, phần 2 `business-rules.md`, và A4. Ba bước này chưa được coi thông báo là năng lực đang có. |
| Status | Answered |
| Câu trả lời | Không. Gửi đề xuất và thông báo là việc mới, chưa có trong hệ thống. Đừng viết như thể đã có sẵn kênh. |

### Q42

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch L2, phần phạm vi demo. `doc/prod.md` §1 ghi không cần SMS, email, hay kết nối hệ thống bệnh viện bên ngoài. Yêu cầu thô đòi gửi đề xuất và thông báo nhưng chưa chỉ kênh. Hiện trạng không có SMS và email (CTX-HT-01 §4). |
| Câu hỏi | Với chức năng này, câu ngoài nhu cầu demo trong `doc/prod.md` §1 và câu gửi đề xuất, thông báo trong yêu cầu thô: câu nào là căn cứ phạm vi? |
| Vì sao cần trả lời trước khi viết tiếp | Hai tài liệu mô tả không cùng một phạm vi kênh. Chưa chọn căn cứ thì story thông báo chưa biết mình đang nằm trong phạm vi demo đã ghi hay đang chờ một quyết định phạm vi khác. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 và phần 2 `business-rules.md` về kênh gửi. A4 của thông báo. |
| Status | Answered |
| Câu trả lời | Lấy doc/prod.md làm căn cứ phạm vi kênh: không SMS, không email, không nối hệ thống bệnh viện bên ngoài. Yêu cầu thô bảo phải gửi nhưng không chỉ kênh. Chúng tôi nhận gửi trong chính MedBook. |

### Q43

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch L3. Yêu cầu thô chọn bệnh nhân theo mức độ ưu tiên y tế và theo sự phù hợp chuyên khoa hoặc bác sĩ. Hồ sơ bệnh nhân chỉ có tên và số điện thoại (HT-ENT-01). Không có dữ liệu y tế. Không có chuyên khoa bệnh nhân mong muốn. |
| Câu hỏi | Hai tiêu chí trong yêu cầu thô có được viết tiếp như dữ liệu bệnh nhân đang có hay không? Căn cứ nào được dùng khi viết tiếp? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, ưu tiên y tế và chuyên khoa mong muốn có thể bị viết thành trường đang có trên hồ sơ. Hiện trạng không có các trường đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (nguồn dữ liệu của hai tiêu chí). A3 và A4 của việc chọn theo ưu tiên y tế và theo sự phù hợp. |
| Status | Answered |
| Câu trả lời | Không viết như dữ liệu bệnh nhân đang có. Hồ sơ chỉ có tên và số điện thoại, giữ vậy. Mức ưu tiên và đích chờ là thông tin mới trên dòng chờ, nhập lúc đăng ký chờ. |

### Q44

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch L4. Yêu cầu thô nói bệnh nhân phản hồi trong X phút. Thẻ feature nói offer vẫn đang đếm thời gian. Hiện trạng không có tác vụ nền, không có cron, không có hàng đợi (CTX-HT-01 §4). |
| Câu hỏi | “Đếm thời gian” trong yêu cầu thô và trên thẻ feature có được dùng như một năng lực hệ thống đang có không? Căn cứ nào được dùng khi viết tiếp? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, hạn X phút có thể bị viết thành việc hệ thống hiện đã tự đếm. Hiện trạng không có năng lực đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` (cách một hạn được nhận biết). A3 và A4 của đường quá hạn. |
| Status | Answered |
| Câu trả lời | Không. Hệ thống hiện không tự đếm giờ. Điều kiện để viết tiếp là so thời điểm hiện tại với hạn ghi trên đề xuất, theo giờ Việt Nam. Đừng ghi là đã có sẵn việc đếm nền. |

### Q45

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch L7. `doc/prod.md` §3 để “thuật toán tối ưu lịch nâng cao” ngoài phạm vi demo. Yêu cầu thô yêu cầu hệ thống tự động xác định bệnh nhân phù hợp nhất theo các tiêu chí đã nêu. Ranh giới giữa hai câu chưa được phân. |
| Câu hỏi | Với chức năng này, câu nào là căn cứ phạm vi: câu ngoài phạm vi trong `doc/prod.md` §3, hay câu chọn bệnh nhân phù hợp nhất trong yêu cầu thô? Chỗ hai câu chồng nhau được xử lý bằng quyết định nào? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, “phù hợp nhất” có thể bị viết thành thuật toán tối ưu mà tài liệu demo đã để ngoài phạm vi, hoặc bị viết thành đã bị cấm toàn bộ. Chưa có ranh giới đã chọn. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 và phần 2 `business-rules.md` về phạm vi của việc chọn người. A4 của tiêu chí chọn. |
| Status | Answered |
| Câu trả lời | Lấy ý trong yêu cầu thô, nhưng chỉ đúng phần này: chọn một người cho một suất, theo khớp đích, rồi mức ưu tiên, rồi thời gian chờ. Không đụng thuật toán tối ưu cả lịch viện trong doc/prod.md. Không xếp lại lịch người khác, không dời lịch. |

### Q46

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch L8. HT-BR-09 đang cho hủy cả lịch đã xác nhận. HT-GAP-19: không tài liệu nào ghi đây là ý định. Yêu cầu thô chỉ đưa “bệnh nhân hủy lịch” làm ví dụ, không phân biệt lịch đã đặt và lịch đã xác nhận. |
| Câu hỏi | Việc hủy được lịch đã xác nhận được lấy làm ý định đã ghi trong tài liệu, hay chỉ là hành vi hiện trạng chưa được tài liệu xác nhận? Căn cứ nào được dùng khi viết tập sự kiện kích hoạt? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, mọi lần hủy lịch đã xác nhận có thể bị viết thành một kích hoạt đã được yêu cầu. Tài liệu chưa ghi ý định đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` và A3, A4 của đường hủy lịch đã xác nhận. Q02 phụ thuộc mục này. |
| Status | Answered |
| Câu trả lời | Lấy làm ý định của bệnh viện. Hủy lịch đã xác nhận là việc đang cho làm và chúng tôi muốn giữ. Hủy lịch đã đặt và hủy lịch đã xác nhận đều kích hoạt. Căn cứ là câu trả lời này. |

### Q47

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch L6. `08-khoang-trong.md` nhắc BR-01, BR-03, BR-06, BR-10, BR-14, BR-16 khi nói về danh sách chờ. Các mã đó không có trong CTX-HT-02. `business-rules.md` phần 2 của chức năng này đang trống. |
| Câu hỏi | Sáu mã BR đó có phải quy tắc của chức năng danh sách chờ hay không? Căn cứ nào được dùng khi viết tiếp? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, các mã trong tài liệu khoảng trống có thể bị viết thành luật đã chốt. Chúng chưa nằm trong quy tắc đang thực thi, và chưa nằm trong phần quy tắc mới. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md`. A3 và A4 không được dẫn sáu mã này như luật đã chốt. |
| Status | Answered |
| Câu trả lời | Không phải quy tắc của danh sách chờ. Đừng dùng sáu mã đó. Quy tắc mới chỉ lấy từ các câu đã trả lời ở nhật ký này. |

### Q48

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng không khớp. Đề bài WB-2, phần hiện trạng, ghi chức năng Quản lý bệnh nhân. Hệ thống chỉ có bảng `patients` do seed nạp; không có endpoint thêm, sửa, hay xem hồ sơ bệnh nhân. |
| Câu hỏi | Câu “Quản lý bệnh nhân” trong đề bài WB-2 có được dùng như năng lực đang có khi viết chức năng danh sách chờ không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, việc sửa hồ sơ bệnh nhân có thể bị viết thành chức năng sẵn có để gắn ưu tiên y tế hoặc chuyên khoa. Hiện trạng không có chức năng đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3, phần 2 `business-rules.md`, và A4. Ba bước này chưa được coi quản lý bệnh nhân là năng lực đang có. |
| Status | Answered |
| Câu trả lời | Không. Đề bài ghi quản lý bệnh nhân nhưng hệ thống không có việc thêm, sửa hồ sơ. Đừng dựa vào đó để gắn ưu tiên y tế vào hồ sơ. |

### Q49

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng khớp một phần. Đề bài WB-2 ghi chức năng Quản lý bác sĩ. Hệ thống chỉ đọc: tìm và xem bác sĩ. Không có thêm hoặc sửa bác sĩ. |
| Câu hỏi | Câu “Quản lý bác sĩ” trong đề bài WB-2 có được dùng như năng lực thêm hoặc sửa bác sĩ đang có không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, thêm hoặc sửa bác sĩ có thể bị viết thành việc hệ thống đang làm. Hiện trạng chỉ có tìm và xem. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3, phần 2 `business-rules.md`, và A4. Ba bước này chưa được coi thêm hoặc sửa bác sĩ là năng lực đang có. |
| Status | Answered |
| Câu trả lời | Không. Hiện chỉ tìm và xem bác sĩ. Không có thêm hoặc sửa bác sĩ, và chức năng này không làm việc đó. |

### Q50

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng không khớp. Đề bài WB-2 ghi chức năng Đổi lịch. Hệ thống không có đổi lịch; chỉ có hủy rồi đặt lại (CTX-HT-01 §4). |
| Câu hỏi | Câu “Đổi lịch” trong đề bài WB-2 có được dùng như năng lực đang có của chức năng danh sách chờ không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, chấp nhận đề xuất hoặc xử lý trùng giờ có thể bị viết thành một lần dời lịch đã có. Hiện trạng không có việc dời lịch. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3, phần 2 `business-rules.md`, và A4. Ba bước này chưa được coi đổi lịch là năng lực đang có. |
| Status | Answered |
| Câu trả lời | Không. Không có đổi lịch, danh sách chờ cũng không đổi lịch. Nhận đề xuất là tạo lịch mới trên suất đang trống. |

### Q51

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng không khớp. Đề bài WB-2 ghi chức năng Thông báo lịch khám. Hệ thống không có thông báo (CTX-HT-01 §4). |
| Câu hỏi | Câu “Thông báo lịch khám” trong đề bài WB-2 có được dùng như năng lực đang có không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, thông báo của danh sách chờ có thể được viết như một chức năng thông báo lịch khám đã có. Hiện trạng không có chức năng đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3, phần 2 `business-rules.md`, và A4 về thông báo. Ba bước này chưa được coi thông báo lịch khám là năng lực đang có. |
| Status | Answered |
| Câu trả lời | Không. Thông báo lịch khám trong đề bài không phải cái đang có. Tin của danh sách chờ là việc mới, trong ứng dụng, theo câu đã trả lời về thông báo. |

### Q52

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng khớp một phần. Đề bài WB-2 ghi actor Patient, Medical Staff, và Admin. Hệ thống chỉ có patient và staff (CTX-HT-01 §2). |
| Câu hỏi | Actor Admin trong đề bài WB-2 có được dùng như một vai đang có khi viết chức năng này không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, việc chốt quy tắc hoặc việc quản trị danh sách chờ có thể được giao cho vai Admin. Hệ thống không có vai đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 nếu actor là Admin. Phần 2 `business-rules.md` nếu một quy tắc giao cho Admin. |
| Status | Answered |
| Câu trả lời | Không. Không có vai Admin. Đừng giao việc chốt hay việc quản trị cho vai đó. |

### Q53

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng không khớp. Đề bài WB-2 ghi luật một bệnh nhân không được đặt hai lịch trùng giờ. Luật đó không có trong code và không có trong `doc/prod.md` (HT-GAP-03). Đã đặt được hai lịch cùng giờ ở hai bác sĩ khác nhau. |
| Câu hỏi | Luật cấm hai lịch trùng giờ trong đề bài WB-2 có phải luật đang thực thi, và có phải quy tắc của chức năng này, hay không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, lọc ứng viên theo trùng giờ có thể bị viết thành luật hệ thống đã có. HT-BR hiện không có luật đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Phần 2 `business-rules.md` về trùng giờ. A4 của đường trùng giờ. Q30 phụ thuộc mục này khi cần dẫn luật đề bài. |
| Status | Answered |
| Câu trả lời | Không phải luật đang chạy, và không phải luật của luồng đặt lịch thường. Với riêng danh sách chờ thì có: không mời và không cho nhận nếu đang có lịch trùng giờ. Đó là quy tắc mới của chức năng này, không lấy từ câu trong đề bài WB-2. |

### Q54

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng không khớp. Đề bài WB-2 ghi luật lịch đã xác nhận phải thông báo cho bác sĩ. Hệ thống không có thông báo. Bác sĩ không đăng nhập (CTX-HT-01 §2, §4). |
| Câu hỏi | Luật “lịch đã xác nhận phải thông báo cho bác sĩ” có được dùng như luật đang thực thi của chức năng này không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, một lần xác nhận hoặc một lần chấp nhận có thể bị viết thành đã có thông báo cho bác sĩ. Hiện trạng không có việc đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3, phần 2 `business-rules.md`, và A4 về thông báo cho bác sĩ. |
| Status | Answered |
| Câu trả lời | Không. Không thông báo cho bác sĩ khi xác nhận lịch, cũng không khi nhận đề xuất. |

### Q55

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng không khớp. Đề bài WB-2 ghi nhân viên có thể đổi lịch. Hệ thống không có đổi lịch (CTX-HT-01 §4). |
| Câu hỏi | Câu “nhân viên có thể đổi lịch” trong đề bài WB-2 có được dùng như quyền đang có của nhân viên không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, quyền nhân viên trên một đề xuất có thể bị viết thành quyền dời lịch. Hiện trạng không có quyền đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 về việc của nhân viên. Phần 2 `business-rules.md` nếu có quy tắc đổi lịch. A4 của đường đó. |
| Status | Answered |
| Câu trả lời | Không. Nhân viên không có quyền đổi lịch. Đừng viết quyền đó vào đề xuất. |

### Q56

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch trong HT-GAP-21, dòng khớp một phần. Đề bài WB-2 ghi chỉ số dashboard của bệnh nhân gồm số lịch của tôi, lịch chờ xác nhận, và slot trống. Hệ thống có ba chỉ số, nhưng “lịch chờ xác nhận” không phải một chỉ số riêng (HT-AC-13.1). |
| Câu hỏi | “Lịch chờ xác nhận” trên dashboard trong đề bài WB-2 có được dùng như một chỉ số đang có không? Căn cứ nào được dùng? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, một story hoặc một tiêu chí có thể lấy “số lịch chờ xác nhận” làm số liệu dashboard đã có. Hiện trạng không tách chỉ số đó. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | A3 và A4 nếu dùng chỉ số “lịch chờ xác nhận” trên dashboard như số liệu đang có. |
| Status | Answered |
| Câu trả lời | Không. Đừng lấy “lịch chờ xác nhận” làm một chỉ số dashboard đang có. Màn hình hiện không tách số đó. |

### Q57

| Trường | Nội dung |
| --- | --- |
| Thông tin còn thiếu | Lệch HT-GAP-20. `doc/prod.md` §8 mô tả đường đi route → service → repository. Bốn endpoint chỉ đọc gọi repository thẳng từ route: `doctors.routes.js` dòng 13, 22, 35 và 44. |
| Câu hỏi | Với bốn endpoint chỉ đọc đó, căn cứ mô tả phân lớp là `doc/prod.md` §8 hay là code đang chạy? Căn cứ nào được dùng khi một việc mới của danh sách chờ đi cạnh các endpoint này? |
| Vì sao cần trả lời trước khi viết tiếp | Nếu bỏ trống, mô tả “mọi endpoint đều đi qua service” có thể bị viết thành hiện trạng của cả bốn endpoint chỉ đọc. Code của chúng không đi qua service. |
| Ai nên trả lời | Bên nêu yêu cầu (bệnh viện trong yêu cầu thô). Vai người được quyền chốt chưa có trong nguồn; đó là Q38, chưa có lời. |
| Bước bị chặn nếu bỏ trống | Mọi bước sau lấy bốn endpoint chỉ đọc này làm mẫu phân lớp. Phần 2 `business-rules.md` không bị đổi nội dung luật hiện có bởi mục này. |
| Status | Answered |
| Câu trả lời | Việc mới của danh sách chờ đi theo lời trong doc/prod.md: đường đi qua chỗ giữ luật, không gọi thẳng như bốn chỗ chỉ đọc kia. Bốn chỗ đó là lệch của code cũ, không lấy làm mẫu. Chức năng này không sửa chúng. |
