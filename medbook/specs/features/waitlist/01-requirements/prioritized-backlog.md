Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Backlog ưu tiên

> **Bước:** A6 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Vai:** Người phân tích nghiệp vụ. Chỉ đề xuất mức.
> **Người quyết:** tổ điều phối lịch khám, ủy quyền trong lượt trả lời này.
> **Nguồn:** `user-stories.md`, `acceptance-criteria.md`, `business-rules.md`, `business-problem.md`, `brief.md`, `requirement-review.md` (mọi finding đã có quyết định), `clarification-log.md` Q01–Q57 đều `Answered`, hiện trạng CTX-HT-02, CTX-HT-06
> Cột **Người quyết** đã điền. Mọi story giữ đúng mức agent đề xuất, nên không có câu lý do lệch. File này đã chốt.

Mức dưới đây là đề xuất cho bản này. Không story nào được đề xuất Won't: US-01 … US-16 đều đã có tiêu chí chấp nhận.

Q01–Q57 đều `Answered`. Cột «Câu còn mở» của mọi story là «—». Không story Must nào còn phụ thuộc câu `Open`.

`có` / `không` ở cột bản đầu của `user-stories.md` là đầu vào, chưa phải mức của bản này. Vòng mà file đó gọi là khép: đưa người vào danh sách, hủy một lịch đang hiệu lực thì mời đúng một người theo thứ tự đã trả lời, người đó thấy đề xuất và chấp nhận hoặc từ chối, quá hạn hoặc từ chối thì sang người kế, hết người thì suất dành cho người đặt thường và nhân viên thấy. Mức Khẩn và Ưu tiên nằm trong vòng đó vì bệnh nhân tự ghi chỉ được Thường.

Độ phức tạp là ước lượng của riêng story, trên luật đã trả lời:

- **Thấp:** một lần ghi hoặc một lần đọc, ít nhánh, bám cửa đang có.
- **Vừa:** nhiều nhánh, hoặc đụng chuỗi mời, vẫn một việc.
- **Cao:** máy chọn và mời người, hoặc chấp nhận tạo lịch với khóa đồng thời và nhiều ngoại lệ.

Vài quyết định ở A5 đã ghi `Chấp nhận sửa` nhưng chưa được viết lại vào tiêu chí. Chỗ đó được nêu ở «Người nên xem lại» của story liên quan. Mức đề xuất đọc theo quyết định đó, không chỉ theo câu tiêu chí đang nằm trên file.

---

## Bảng đề xuất

| ID | Việc | Mức agent đề xuất | Độ phức tạp | Người quyết |
| --- | --- | --- | --- | --- |
| US-01 | Bệnh nhân tự đăng ký chờ một đích | Must | Thấp | Must |
| US-02 | Bệnh nhân gỡ dòng chờ của mình | Must | Vừa | Must |
| US-03 | Bệnh nhân xem dòng chờ và đề xuất của mình | Must | Vừa | Must |
| US-04 | Bệnh nhân chấp nhận đề xuất trong hạn | Must | Cao | Must |
| US-05 | Bệnh nhân từ chối đề xuất trong hạn | Must | Vừa | Must |
| US-06 | Nhân viên ghi giúp bệnh nhân vào danh sách chờ | Must | Thấp | Must |
| US-07 | Nhân viên gỡ bất kỳ dòng chờ | Must | Vừa | Must |
| US-08 | Nhân viên gán hoặc đổi mức ưu tiên | Must | Thấp | Must |
| US-09 | Nhân viên xem mọi dòng chờ và mọi đề xuất | Must | Vừa | Must |
| US-10 | Mời lần lượt khi hủy lịch đang hiệu lực | Must | Cao | Must |
| US-11 | Nhân viên thấy suất dành cho người đặt thường | Must | Thấp | Must |
| US-12 | Nhân viên trả lời thay khi bệnh nhân gọi quầy | Should | Vừa | Should |
| US-13 | Nhân viên chỉ một người hợp lệ để mời trước | Could | Vừa | Could |
| US-14 | Nhân viên bỏ qua người đang tới lượt | Could | Vừa | Could |
| US-15 | Nhân viên dừng chuỗi mời | Could | Vừa | Could |
| US-16 | Tin chưa tới và gửi lại trong hạn đang chạy | Should | Vừa | Should |

11 Must, 2 Should, 3 Could, 0 Won't.

---

## US-01 — Bệnh nhân tự đăng ký chờ một đích

**Mức agent đề xuất:** Must
**Độ phức tạp:** Thấp
**Người quyết:** Must

Bản đầu ghi có. Đây là một cửa đưa người vào danh sách. Không có dòng chờ thì US-10 không có ai để mời. Story này không cần story khác để ghi được một dòng; US-10 chỉ chạy có ích khi đã có US-01 hoặc US-06. Thiếu US-01 thì chỉ còn đường quầy, bệnh nhân không tự đứng chờ một bác sĩ hoặc một chuyên khoa. Đăng nhập, vai bệnh nhân và mã hồ sơ trên phiên đang có (HT-BR-01, HT-BR-02, HT-BR-03). Bác sĩ và chuyên khoa đang tra được (HT-BR-13). Danh sách chờ chưa có trong hệ thống đang chạy.

Người nên xem lại: RV13 đã nhận hai lần ghi cùng một bệnh nhân và cùng một đích gửi cùng lúc thì một lần thành, lần kia bị từ chối, còn một dòng. Then đó chưa nằm trong AC-01.

## US-02 — Bệnh nhân gỡ dòng chờ của mình

**Mức agent đề xuất:** Must
**Độ phức tạp:** Vừa
**Người quyết:** Must

Bản đầu ghi có. Bệnh nhân rời một đích khi không còn chờ. Cần đã có dòng (US-01 hoặc US-06). Gỡ đúng dòng của người đang giữ đề xuất chưa kết thúc thì đóng đề xuất ngay, không tính là từ chối, rồi mời người kế nếu suất còn trống và còn ít nhất 30 phút (RV05). Nhánh đó dùng chuỗi của US-10, nên độ phức tạp là Vừa dù thao tác gỡ một dòng là nhỏ. Thiếu story này, người không còn chờ vẫn được xét; suất đang mời có thể bị giữ đến một request so hạn. Quyền «chỉ việc của mình» làm cùng kiểu với bệnh nhân hủy lịch của mình (HT-BR-09). Hệ thống đang chạy chưa có thao tác gỡ dòng chờ.

Người nên xem lại: AC-02.1 hiện chỉ nói lần chọn sau không xét dòng đã gỡ. RV05 chưa được viết vào tiêu chí. Nếu một vòng không chứa nổi tập Must, đây là chỗ cân nhắc hạ Should trước US-10 và US-04: từ chối (US-05) vẫn giữ dòng cho suất khác, nhưng không ai thôi chờ một đích.

## US-03 — Bệnh nhân xem dòng chờ và đề xuất của mình

**Mức agent đề xuất:** Must
**Độ phức tạp:** Vừa
**Người quyết:** Must

Bản đầu ghi có. Kênh đã chốt là trong MedBook sau khi đăng nhập. Bệnh nhân cần thấy đích đang chờ, đề xuất đang mở, thời điểm hết hạn, và kết cục đã kết thúc thì mới tự chấp nhận hoặc từ chối. Đề xuất do US-10 tạo. Mở chỗ của mình là một request có đụng đề xuất, nên phép so hạn chạy ở đây (RV03). Thiếu chỗ xem thì hạn 15 phút không có nơi để bệnh nhân đọc, và chuỗi im lặng không tiến khi bệnh nhân không mở được gì. Màn lịch của bệnh nhân và luật chỉ thấy lịch của mình đang có (HT-CMP-25, HT-BR-11). Tin trong ứng dụng chưa có.

Người nên xem lại: AC-03.2 là phía bệnh nhân của tình huống bắt buộc «tin gửi không tới mà đề xuất vẫn còn hạn». RV06: tin là bản ghi tách khỏi đề xuất; «chưa tới» là trạng thái bản ghi đó; bệnh nhân chưa mở ứng dụng không phải tin thất bại. Phía nhân viên và việc gửi lại nằm ở US-16.

## US-04 — Bệnh nhân chấp nhận đề xuất trong hạn

**Mức agent đề xuất:** Must
**Độ phức tạp:** Cao
**Người quyết:** Must

Bản đầu ghi có. Đây là lúc suất đang mời thành lịch đã đặt, chờ nhân viên xác nhận, đúng hình thức trên đề xuất, và dòng chờ đúng đích được gỡ. Cần đề xuất của US-10 và chỗ xem của US-03. Thiếu chấp nhận thì danh sách chờ không biến suất hủy thành lịch. Đường đặt lịch đang chạy làm được phần kết quả này trong một giao dịch: khóa dòng slot, tạo lịch trạng thái đã đặt, chuyển slot sang đã đặt (F-1, HT-BR-06, HT-BR-07). Hai lời chấp nhận cùng suất dùng cùng kiểu khóa và chỉ mục một lịch đang hoạt động (HT-BR-08). Xác nhận lịch sau đó vẫn là việc nhân viên hiện có (HT-BR-10), không thuộc story này. Hình thức lấy đúng đề xuất; đường đặt thường đang đổi giá trị lạ thành trực tiếp (HT-BR-06), đường chấp nhận không đi theo kiểu đó (WL-BR-16, WL-BR-20).

Người nên xem lại: RV04 chốt tình huống bắt buộc là hai lời chấp nhận khi suất chưa có lịch đang hoạt động, không phải hai đề xuất đã mở sẵn. AC-04.5 hiện vẫn Given hai bệnh nhân cùng có đề xuất. RV08: mời người kế chỉ khi lần gửi còn ít nhất 30 phút. Hai chỗ này chưa sửa vào tiêu chí. Story này cùng US-10 là hai phần nặng của tập Must.

## US-05 — Bệnh nhân từ chối đề xuất trong hạn

**Mức agent đề xuất:** Must
**Độ phức tạp:** Vừa
**Người quyết:** Must

Bản đầu ghi có. Bệnh nhân nhường đúng suất này, dòng chờ còn, người phù hợp kế tiếp được xét, và suất vừa từ chối không mời lại họ. Cần đề xuất của US-10. Việc chọn người kế và hạn mới là luật của US-10. Thiếu từ chối thì lượt chỉ sang người sau khi quá hạn, mà quá hạn chỉ được nhận ra trong một request so hạn (RV03). Chuỗi đứng nếu bệnh nhân không mở ứng dụng và không ai xem. Từ chối không tạo lịch. Kiểm người được trả lời làm cùng kiểu kiểm chủ lịch (HT-BR-09).

Người nên xem lại: RV08 — chỉ mời người kế khi lần gửi còn ít nhất 30 phút. Dưới 30 phút thì không gửi, suất để người đặt thường. Câu nhân viên thấy trong trường hợp dưới 30 phút thuộc US-10, không dùng hai câu của US-11.

## US-06 — Nhân viên ghi giúp bệnh nhân vào danh sách chờ

**Mức agent đề xuất:** Must
**Độ phức tạp:** Thấp
**Người quyết:** Must

Bản đầu ghi có. Đây là cửa còn lại để đưa người vào danh sách: người nhờ qua quầy. Pain hiện tại nằm ở những người này — nhân viên đang gọi hoặc nhắn theo danh sách ngoài hệ thống. Cùng luật một đích và cấm ghi trùng với US-01. Khẩn hoặc Ưu tiên không phát sinh ở bước ghi; muốn mức đó thì qua US-08. Thiếu US-06 thì bệnh nhân không vào MedBook vẫn đứng ngoài danh sách, quầy giữ sổ giấy. Vai nhân viên đang có (HT-BR-03). Hồ sơ bệnh nhân, bác sĩ và chuyên khoa đang có. Story này không tạo hồ sơ bệnh nhân mới (WL-BR-39).

Người nên xem lại: RV10 — nhân viên ghi giúp mà không gửi mức thì lưu Thường, mốc bắt đầu chờ là lúc dòng được ghi nhận. AC-06.1 hiện chưa nói mức và mốc. Nếu một vòng phải cắt bớt sau US-02 và US-07, story này là ứng viên Should tiếp theo: vòng tự đăng ký vẫn vào được bằng US-01, còn pain quầy thì hụt.

## US-07 — Nhân viên gỡ bất kỳ dòng chờ

**Mức agent đề xuất:** Must
**Độ phức tạp:** Vừa
**Người quyết:** Must

Bản đầu ghi có. Quầy sửa danh sách khi một người không còn chờ đích đó, kể cả dòng bệnh nhân tự ghi. Cùng hệ quả RV05 với US-02 khi dòng bị gỡ đang giữ đề xuất. Thiếu story này, dòng sai chỉ hết khi chính bệnh nhân gỡ (US-02) hoặc khi họ nhận suất và chấp nhận. Nhân viên hủy được lịch của bất kỳ ai là mẫu quyền đang có (HT-BR-09). Chưa có gỡ dòng chờ.

Người nên xem lại: AC-07.1 chưa có nhánh RV05. Cân nhắc hạ Should cùng US-02 nếu tập Must không vừa một vòng. Gỡ người đang được mời sẽ mời người kế khi còn đủ điều kiện; muốn trả suất về trống và không mời ai nữa thì đó là US-15, không phải story này.

## US-08 — Nhân viên gán hoặc đổi mức ưu tiên

**Mức agent đề xuất:** Must
**Độ phức tạp:** Thấp
**Người quyết:** Must

Bản đầu ghi có, và đoạn mở của file story nói mức ưu tiên nằm trong vòng khép: bệnh nhân tự ghi chỉ được Thường, chỉ nhân viên gán Khẩn hoặc Ưu tiên. Không gán được thì thứ tự đã trả lời không đưa người cần xét trước lên trên. Việc của riêng story là ghi và đổi một mức trên dòng đã có (US-01 hoặc US-06). AC-08.1 và AC-08.2 chỉ nhìn được người nhận đề xuất đầu khi US-10 chạy. Thiếu story này, mọi dòng ở Thường; thứ tự còn lại là số phút chờ, thời điểm ghi nhận, rồi mã bệnh nhân. Hồ sơ bệnh nhân đang chỉ có tên và số điện thoại, không có mức y tế để suy ra. Mức ghi trên dòng chờ, không ghi vào hồ sơ (WL-BR-09).

Người nên xem lại: RV07 giữ nguyên — mọi nhân viên gán Khẩn, Ưu tiên hoặc Thường, không cần lý do, không có chỗ ghi ai đổi mức. Nếu bản này chưa nhận lệch đó, hạ Should; US-10 vẫn mời được, và dòng thiếu mức được coi là Thường (AC-10.18). RV09 — sau khi một dòng Khẩn xuống Thường, đề xuất đầu thuộc dòng Ưu tiên còn lại. AC-08.2 hiện chưa chỉ đúng dòng đó.

## US-09 — Nhân viên xem mọi dòng chờ và mọi đề xuất

**Mức agent đề xuất:** Must
**Độ phức tạp:** Vừa
**Người quyết:** Must

Bản đầu ghi có. Quầy thấy ai đang chờ và từng suất đang mời ai. Đây là danh sách hôm nay đang nằm ngoài hệ thống. Đọc dòng do US-01, US-06, US-08 tạo và đề xuất do US-10 tạo. Xem đề xuất là một request so hạn (RV03): nhân viên mở danh sách thì đề xuất quá hạn có thể thành quá hạn và mời người kế trong chính request đó, nếu còn đủ 30 phút. Thiếu chỗ xem, quầy không biết chuỗi đang đứng ở ai, và mất cửa làm chuỗi im lặng chạy tiếp khi bệnh nhân không mở ứng dụng. Màn lịch theo ngày của nhân viên đang có (HT-CMP-26, HT-BR-11).

Người nên xem lại: API lịch của nhân viên đang trả kèm số điện thoại bệnh nhân (HT-BR-11). RV13: API mới và tin mới không trả mật khẩu và không trả số điện thoại. Khối trả về của danh sách lịch không dùng nguyên cho danh sách chờ.

## US-10 — Mời lần lượt khi hủy lịch đang hiệu lực

**Mức agent đề xuất:** Must
**Độ phức tạp:** Cao
**Người quyết:** Must

Bản đầu ghi có. Đây là việc thay cho nhân viên gọi từng người. Hủy một lịch đang hiệu lực, kể cả lịch đã xác nhận, nếu suất còn ít nhất 30 phút trước giờ bắt đầu theo giờ Việt Nam, thì một người được mời theo khớp đích, rồi mức, rồi thời gian chờ, hạn 15 phút kể từ lúc tạo đề xuất. Từ chối hoặc quá hạn thì sang người kế. Suất của đề xuất chưa kết thúc không hiện là giờ trống và không đặt được theo luồng thường. Cần ít nhất một đường tạo dòng (US-01 hoặc US-06). Khẩn và Ưu tiên cần US-08; thiếu mức vẫn được xét như Thường. Bệnh nhân thấy và trả lời ở US-03, US-04, US-05. Câu khi hết người hoặc không ai khớp nằm ở US-11. Thiếu story này, hủy vẫn chỉ đưa lịch sang đã hủy và slot về còn trống (HT-BR-09); danh sách chờ không được mời.

Hủy đang chạy giữ điều kiện 404, 409, 403 và vẫn để slot `available` (F-2, HT-BR-09, RV02). Danh sách giờ trống đang lọc slot còn trống, ngày từ hôm nay (HT-BR-12); suất có đề xuất chưa kết thúc phải ra khỏi danh sách đó (WL-BR-28). Lần đặt thường vào suất đang mời trả 409 «Khung giờ đã được đặt», đúng câu đang có (HT-BR-05). Khóa dòng trong một giao dịch là mẫu của F-1 và là nguyên tắc V. Hệ thống đang chạy không có cron, hàng đợi, hay `setInterval`. Không thêm thư viện runtime.

Người nên xem lại:

- RV02. Không chuyển slot sang `booked` khi chưa có lịch. Test hủy hiện có đòi slot hiện lại trong giờ trống. Hủy mà tạo được đề xuất sẽ làm slot đó không hiện, dù status vẫn `available`. Nguyên tắc I giữ request, response và mã lỗi của endpoint đang chạy. Phần lọc suất đang mời đã được chốt ở WL-BR-28; đây là chỗ đụng hệ thống đang chạy nặng nhất của bản này.
- RV03. Không thêm việc nền. Phép so hạn chạy trong request có đụng đề xuất hoặc suất đang mời. Không có request thì chuỗi đứng. Tổ điều phối đã chấp nhận.
- RV12. Cột ngày và giờ của slot là giờ tường Việt Nam. So hạn 15 phút và mốc 30 phút bằng giờ hiện tại đã đổi sang UTC+7. Không cộng 7 giờ vào cột slot. Đọc nhầm thì người được mời đổi.
- RV08. Dưới 30 phút thì không gửi, và nhân viên thấy suất không được mời vì còn dưới 30 phút. Không dùng hai câu của US-11.

## US-11 — Nhân viên thấy suất dành cho người đặt thường

**Mức agent đề xuất:** Must
**Độ phức tạp:** Thấp
**Người quyết:** Must

Bản đầu ghi có. Quầy biết một suất hủy đã xong chuỗi mời và dành cho người đặt thường: không có người chờ phù hợp, hoặc đã xét hết mà không ai nhận. Toàn bộ điều kiện để tới hai câu này nằm ở US-10. Khi suất còn đề xuất chưa kết thúc, hai câu này không được hiện (AC-11.3). Thiếu story này, slot vẫn về trống theo luật đang chạy, người khác vẫn đặt được, nhưng quầy không có câu phân biệt vì sao không còn lời mời. Danh sách giờ trống và luật đặt slot còn trống đang có (HT-BR-05, HT-BR-12). Việc mới là ghi chú cho nhân viên.

Người nên xem lại: RV08 tách riêng trường hợp còn dưới 30 phút. Câu của trường hợp đó thuộc US-10, không dùng «không có người chờ phù hợp» hay «đã xét hết danh sách, không ai nhận».

## US-12 — Nhân viên trả lời thay khi bệnh nhân gọi quầy

**Mức agent đề xuất:** Should
**Độ phức tạp:** Vừa
**Người quyết:** Should

Bản đầu ghi không. Vòng trong MedBook vẫn khép bằng US-03, US-04 và US-05. Giá trị của story này là khép lượt khi bệnh nhân gọi quầy: kết quả giống tự chấp nhận hoặc tự từ chối, và người xem nhận ra nhân viên là người trả lời. Chấp nhận thay đi cùng kết quả US-04, từ chối thay đi cùng kết quả US-05, người kế đi cùng US-10. Để sau bản này thì người chỉ gọi quầy không khép được lượt trên hệ thống; chuỗi đứng đến khi có một request so hạn. Giao dịch tạo lịch và đường từ chối của hai story Must được dùng lại; phần thêm là ghi người trả lời là nhân viên. Hệ thống không có dấu cuộc gọi.

Người nên xem lại: muốn khớp cột bản đầu thì hạ Could. Muốn quầy khép cuộc gọi trong bản này thì giữ Should hoặc kéo Must. RV07 giữ nguyên: trả lời thay không có dấu cuộc gọi trong hệ thống. RV08 vẫn chặn lần mời kế khi dưới 30 phút.

## US-13 — Nhân viên chỉ một người hợp lệ để mời trước

**Mức agent đề xuất:** Could
**Độ phức tạp:** Vừa
**Người quyết:** Could

Bản đầu ghi không. Quầy đưa một người còn hợp lệ lên trước thứ tự tự động, trên suất đang mời. Cần chuỗi của US-10. Điều kiện hợp lệ dùng lại đích, trùng giờ, đề xuất chưa kết thúc khác, và mốc 30 phút. Để sau bản này thì thứ tự đã trả lời vẫn chọn người; quầy không chen hàng. Tạo đề xuất dùng cùng nội dung bắt buộc với US-10. Đã có tiêu chí, nên không đề xuất Won't.

Người nên xem lại: RV11 — đang có đề xuất mở thì thu hồi đề xuất đó, không tính là từ chối; người bị thu hồi vẫn được xét lại đúng suất này sau người được chỉ; không có hai đề xuất chưa kết thúc trên cùng một slot. AC-13 hiện chưa nói hết việc thu hồi. RV07 — chỉ tay không cần lý do. RV13 — chưa có Then khi người không phải nhân viên làm việc này. Kéo lên Should chỉ khi quầy phải chen thứ tự trong bản này.

## US-14 — Nhân viên bỏ qua người đang tới lượt

**Mức agent đề xuất:** Could
**Độ phức tạp:** Vừa
**Người quyết:** Could

Bản đầu ghi không. Người đang tới lượt không nhận suất này, dòng chờ của họ vẫn còn, suất sang người sau. Người kế là việc của US-10. Để sau bản này, muốn một người không nhận suất này thì còn từ chối (US-05: tính là từ chối, không xét lại đúng suất) hoặc gỡ dòng (US-02, US-07). Đường mời người kế được dùng lại. Đã có tiêu chí, nên không đề xuất Won't.

Người nên xem lại: RV11 — bỏ qua thì người đó không được xét lại đúng slot này đến hết chuỗi, không tính là từ chối, dòng chờ còn, vẫn được xét slot khác. AC-14 hiện chưa nói hết việc loại khỏi đúng slot. RV07 — bỏ qua không cần lý do.

## US-15 — Nhân viên dừng chuỗi mời

**Mức agent đề xuất:** Could
**Độ phức tạp:** Vừa
**Người quyết:** Could

Bản đầu ghi không. Nhân viên chấm dứt chuỗi của một suất: thu hồi đề xuất đang chờ, bệnh nhân thấy đề xuất không còn và kết cục không phải từ chối, dòng chờ còn, không mời người tiếp, suất về trống. Cần đề xuất đang mở của US-10. Để sau bản này, gỡ dòng của người đang được mời (US-02, US-07) theo RV05 sẽ mời người kế nếu suất còn trống và còn đủ 30 phút. Đó không phải dừng chuỗi. Suất về trống thì danh sách giờ trống đang có nhận lại (HT-BR-12). Đã có tiêu chí, nên không đề xuất Won't.

Người nên xem lại: đây là lối duy nhất trả suất về trống ngay mà không sang người kế. Nếu quầy cần lối đó trong bản này, kéo Should. Không gộp story này vào US-02 hay US-07.

## US-16 — Tin chưa tới và gửi lại trong hạn đang chạy

**Mức agent đề xuất:** Should
**Độ phức tạp:** Vừa
**Người quyết:** Should

Bản đầu ghi không, vì bệnh nhân vào MedBook vẫn thấy đề xuất và vẫn trả lời trong hạn cũ (Q34). Phía bệnh nhân của tình huống đó đã nằm ở US-03, AC-03.2. Story này thêm phía nhân viên: thấy tin chưa tới, gửi lại được khi chưa qua hạn, hạn không tính lại, lượt không sang người khác chỉ vì tin chưa tới. Qua hạn thì vẫn quá hạn và mời người kế như US-10 (AC-16.3). Để sau bản này, bệnh nhân vẫn trả lời được trên đề xuất; quầy không thấy trạng thái chưa tới và không có thao tác gửi lại. Không có SMS, email, hay kênh gửi bên ngoài để dùng lại. Tin là bản ghi mới trong MedBook. «Chưa tới» là trạng thái của bản ghi đó, dựng được trong ca kiểm; bệnh nhân chưa mở ứng dụng không phải tin thất bại (RV06).

Người nên xem lại: muốn bản này chỉ khép vòng trong ứng dụng, đúng cột bản đầu, thì hạ Could. Muốn đủ phía nhân viên của tình huống bắt buộc trên thẻ thì giữ Should. RV14 giữ cả AC-03.2 và AC-16.1; khi hai Then lệch nhau, chuẩn là WL-BR-38. RV13 chưa có Then khi người không phải nhân viên gửi lại.

---

## Tập Must và chỗ xem của cả bản

Tập Must đã chốt là đúng 11 story bản đầu ghi có: US-01 … US-11. Hai story nặng là US-10 và US-04. Chín story còn lại ghi dòng, gỡ dòng, xem, từ chối, gán mức, hoặc ghi câu kết của chuỗi.

Tổ điều phối giữ cả 11 ở Must cho một vòng. Không hạ US-02, US-07, US-06 hay US-08. Hạ US-02 và US-07 thì không ai rời đích, và nhánh RV05 không có trong bản này. Hạ US-06 thì quầy không ghi giúp, trong khi pain đang nằm ở người nhờ qua quầy. Hạ US-08 thì mọi dòng là Thường và thứ tự Khẩn, Ưu tiên không chạy. US-10, US-03, US-04, US-05 và US-11 là phần câu vòng khép. US-01 và US-06 đều ở Must vì cần cả hai cửa đưa người vào danh sách. US-09 ở Must vì vừa là chỗ quầy nhìn danh sách, vừa là một request làm phép so hạn khi bệnh nhân không mở ứng dụng.

US-12 và US-16 chốt Should. Vòng trong MedBook vẫn khép không cần hai story này; quầy trả lời thay và gửi lại tin là phần làm thêm nếu vòng còn sức. US-13, US-14, US-15 chốt Could. Không có mức Won't.

Các mục «Người nên xem lại» là việc viết lại tiêu chí theo quyết định A5 đã nhận. Chúng không đổi mức của story. Q01–Q57 đều `Answered`. Không story Must nào còn phụ thuộc câu `Open`.
