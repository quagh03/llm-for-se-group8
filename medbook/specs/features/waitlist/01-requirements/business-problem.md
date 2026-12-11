Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Vấn đề nghiệp vụ

> **Bước:** A1 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Xác nhận:** người dùng, 2026-12-08
> **Nguồn:** `context/yeu-cau-chuc-nang-moi.md`, `specs/features/waitlist/brief.md`, `context/boi-canh-chung/01-pham-vi-va-boi-canh.md`, `02-quy-tac-nghiep-vu.md`, `04-du-lieu.md`, `08-khoang-trong.md`, `10-nguyen-tac-va-rang-buoc.md`, `doc/prod.md`
> Bước này dừng ở bối cảnh nghiệp vụ. Chưa có user story. Chưa có kiến trúc, API, hay cấu trúc dữ liệu mới. Quy tắc mới nằm ở `business-rules.md` và đang để trống.

---

## 1. Vấn đề

MedBook đang cho bệnh nhân tìm bác sĩ, xem giờ trống, đặt lịch (trực tiếp hoặc online) và hủy lịch. Nhân viên xem lịch hẹn theo ngày, xác nhận hoặc hủy, thêm slot, chặn giờ và mở lại slot. Hai vai này là toàn bộ người dùng của hệ thống.

Khi một lịch đang hoạt động bị hủy, hệ thống làm đúng HT-BR-09: lịch chuyển sang đã hủy và slot về còn trống. Ngoài luật đó, hệ thống không có danh sách chờ, không có đề xuất khung giờ, không có hạn phản hồi, không có thông báo.

Yêu cầu thô mô tả việc bệnh viện đang làm ngoài hệ thống: nhân viên tự gọi điện hoặc nhắn tin cho từng bệnh nhân trong một danh sách chờ. Bệnh viện muốn một cơ chế, khi slot trở nên khả dụng, chỉ ra bệnh nhân phù hợp nhất trong danh sách đó, gửi đề xuất, chờ phản hồi trong một khoảng thời gian, rồi chuyển sang người tiếp theo nếu người được chọn từ chối hoặc không phản hồi. Yêu cầu cũng nói tới xung đột lịch và thông báo cho các bên.

Ví dụ duy nhất được nêu cho “slot trống đột ngột” là bệnh nhân hủy lịch. Ba tình huống ghi trên thẻ feature chưa có kết quả nghiệp vụ: hai bệnh nhân chấp nhận cùng một slot gần như đồng thời; thông báo gửi thất bại trong lúc đề xuất vẫn đang đếm thời gian; bệnh nhân chấp nhận sau khi đề xuất đã hết hạn.

## 2. Pain point theo từng bên bị ảnh hưởng

| Bên | Việc đang xảy ra | Căn cứ |
| --- | --- | --- |
| **Nhân viên** | Khi slot trống đột ngột, nhân viên tự gọi hoặc nhắn từng người trong danh sách chờ. Hệ thống không giữ danh sách đó và không gửi giúp. Trong lúc nhân viên đang liên hệ, slot đã về còn trống, hiện với mọi bệnh nhân và đặt được theo luật hiện tại. | Yêu cầu thô; CTX-HT-01 §4; HT-BR-09, HT-BR-12, HT-BR-05 |
| **Bệnh nhân đang nằm trong danh sách chờ thủ công** | Việc mời họ nhận slot do nhân viên gọi hoặc nhắn từng người. Hệ thống không có thao tác để đứng chờ một bác sĩ, một chuyên khoa, hay một khung giờ. Hồ sơ bệnh nhân chỉ có tên và số điện thoại, không có mức ưu tiên y tế hay chuyên khoa mong muốn, trong khi yêu cầu thô muốn dùng các tiêu chí đó để chọn người. | Yêu cầu thô; CTX-HT-01 §4; HT-ENT-01 |
| **Bệnh viện** (bên nêu yêu cầu) | Muốn thay việc liên hệ thủ công bằng cách chọn người, gửi đề xuất và chuyển người khi từ chối hoặc im lặng. Không có vai người dùng riêng để chịu việc này; pain vận hành đang nằm ở nhân viên. | Yêu cầu thô; CTX-HT-01 §2 |
| **Bác sĩ** | Nguồn không ghi một pain của bác sĩ. Bác sĩ là dữ liệu, không đăng nhập, không nhận thông báo. | CTX-HT-01 §2, §4. Cần xác nhận. |

Bệnh nhân đang đặt và hủy theo luồng hiện có không được yêu cầu thô mô tả là bên đang đau. Họ là người dùng của các luật phải giữ (mục 4 và mục 8).

## 3. Mục tiêu

Các mục tiêu dưới đây nhắc lại ý muốn của yêu cầu thô. Chưa có thước đo, chưa có thứ tự giữa các tiêu chí chọn người.

1. Khi một slot khám trở nên khả dụng, chỉ ra được bệnh nhân phù hợp nhất trong danh sách chờ.
2. Các yếu tố được nhắc để chọn người: mức độ ưu tiên y tế, thời gian chờ, sự phù hợp chuyên khoa hoặc bác sĩ.
3. Người được chọn nhận một đề xuất và phản hồi trong một hạn thời gian mà yêu cầu thô đang ghi là “X phút”.
4. Từ chối hoặc không phản hồi thì xét người tiếp theo.
5. Xung đột lịch được xử lý.
6. Các bên được thông báo đầy đủ.
7. Ba tình huống trên thẻ feature có kết quả rõ.

Định nghĩa của từng mục, và thước đo của mục tiêu, còn thiếu. Cần xác nhận.

## 4. Stakeholder

| Bên | Trong hệ thống hiện tại | Việc liên quan tới chức năng này | Căn cứ |
| --- | --- | --- | --- |
| **Bệnh nhân** (`patient`) | Có, đăng nhập được | Đặt và hủy lịch của mình. Yêu cầu thô còn muốn người trong danh sách chờ nhận đề xuất và phản hồi. | CTX-HT-01 §2; yêu cầu thô |
| **Nhân viên** (`staff`) | Có, đăng nhập được | Đang tự liên hệ danh sách chờ. Xem, xác nhận, hủy lịch; thêm, chặn, mở lại slot. Việc nhân viên còn làm gì trên danh sách chờ mới chưa được nêu. | CTX-HT-01 §2; yêu cầu thô. Cần xác nhận. |
| **Bác sĩ** | Chỉ là dữ liệu, không đăng nhập | Yêu cầu thô không nêu bác sĩ là người thao tác. “Tất cả các bên” chưa chỉ bác sĩ có nằm trong đó hay không. | CTX-HT-01 §2. Cần xác nhận. |
| **Bệnh viện** | Không có vai quản trị | Bên viết yêu cầu. Ai đứng ra chốt quy tắc chưa được chỉ. | Yêu cầu thô; CTX-HT-01 §2. Cần xác nhận. |

Không có vai quản trị viên. Không thêm vai mới tại bước này.

## 5. Giá trị kỳ vọng

Giá trị dưới đây là điều yêu cầu thô hướng tới. Chưa có số đo.

| Bên | Giá trị yêu cầu đang hướng tới | Chỗ chưa đo được |
| --- | --- | --- |
| Nhân viên | Có cơ chế chọn và liên hệ người trong danh sách chờ khi slot trống, thay cho việc tự gọi hoặc nhắn từng người. | Phần việc thủ công còn lại, nếu còn. Cần xác nhận. |
| Bệnh nhân trong danh sách chờ | Được xét khi có slot, nhận đề xuất, và có hạn để trả lời. Người từ chối hoặc im lặng thì lượt chuyển đi. | Tiêu chí “phù hợp”, hạn phút, kênh nhận đề xuất. Cần xác nhận. |
| Bệnh viện | Slot trống được đưa lần lượt tới người được chọn. | Kết quả khi không còn người, hoặc khi không ai phản hồi. Cần xác nhận. |
| Bác sĩ | Nguồn chưa nêu giá trị riêng cho bác sĩ. | Cần xác nhận. |
| Bệnh nhân dùng luồng đặt / hủy hiện có | Luồng đó tiếp tục đúng hợp đồng đang chạy. | Đây là ràng buộc phải giữ (mục 8), chưa phải lợi ích mới được yêu cầu đo. |

## 6. Trong phạm vi

Phạm vi dưới đây là ý muốn đã được viết trong yêu cầu thô và trên thẻ feature. Đây chưa phải quy tắc đã chốt.

- Chọn bệnh nhân trong danh sách chờ khi một slot khám trở nên khả dụng. Ví dụ được nêu: bệnh nhân hủy lịch.
- Dùng các yếu tố đã nhắc khi chọn: mức độ ưu tiên y tế, thời gian chờ, phù hợp chuyên khoa hoặc bác sĩ.
- Gửi đề xuất cho bệnh nhân được chọn và nhận phản hồi trong hạn “X phút”.
- Khi người đó từ chối hoặc không phản hồi, chuyển sang bệnh nhân tiếp theo.
- Xử lý xung đột lịch.
- Thông báo cho các bên.
- Có câu trả lời nghiệp vụ cho ba tình huống trên thẻ: hai người chấp nhận cùng một slot gần như đồng thời; thông báo gửi thất bại trong lúc đề xuất vẫn đếm thời gian; chấp nhận sau khi đề xuất hết hạn.

Sự kiện nào làm slot “khả dụng”, nội dung từng yếu tố chọn, giá trị của X, kênh gửi, nghĩa của xung đột, và kết quả của từng tình huống: xem mục 12. Cần xác nhận.

## 7. Ngoài phạm vi

Những mục sau đứng ngoài chức năng này vì ràng buộc dự án hoặc vì yêu cầu thô không nêu.

- Đổi request, response hoặc mã lỗi của 16 endpoint đang chạy. Nguyên tắc I.
- Thêm thư viện runtime ngoài `express` và `pg`. Nguyên tắc II.
- Thay xác thực demo bằng xác thực thật. Ràng buộc kỹ thuật trong CTX-NT; `doc/prod.md` §1.
- Đăng ký tài khoản, đổi mật khẩu, vai quản trị, tài khoản đăng nhập cho bác sĩ. CTX-HT-01 §4; `doc/prod.md` §3.
- Thêm, sửa, xóa hồ sơ bệnh nhân hoặc bác sĩ như một chức năng quản trị. CTX-HT-01 §4.
- Đổi lịch: dời một lịch hẹn đã có sang slot khác. CTX-HT-01 §4. Yêu cầu thô không nêu việc dời lịch.
- Thanh toán, bảo hiểm, hồ sơ bệnh án, đồng bộ lịch bên ngoài, đa cơ sở, nhật ký pháp lý. `doc/prod.md` §3.
- SMS, email, và kết nối hệ thống bệnh viện bên ngoài. `doc/prod.md` §1 ghi các kênh này không thuộc nhu cầu demo. Yêu cầu thô đòi gửi đề xuất và thông báo, nhưng chưa chỉ kênh. Các kênh ấy chưa được đưa vào phạm vi. Cần xác nhận.
- Thuật toán tối ưu lịch nâng cao theo đúng chỗ `doc/prod.md` §3 đã để ngoài demo. Ranh giới giữa mục này và ý “chọn bệnh nhân phù hợp nhất” của yêu cầu thô chưa được phân. Cần xác nhận.
- Sửa toàn bộ khoảng trống HT-GAP của hệ thống cũ như một mục tiêu của chức năng. Phần việc mới vẫn phải tuân các điều mục 8 đã cấm lặp lại (seed ghi đè, lỗi lộ SQL, đổi `slots.status` ngoài giao dịch).

## 8. Ràng buộc chức năng này phải giữ

Trích từ `10-nguyen-tac-va-rang-buoc.md`. Đây là điều đã có hiệu lực với mọi chức năng, nhắc lại cho danh sách chờ.

| Nguồn | Điều phải giữ | Chỗ chức năng này đụng tới |
| --- | --- | --- |
| Nguyên tắc I | 16 endpoint hiện có giữ nguyên request, response và mã lỗi. 14 test trong `tests/api.test.js` luôn xanh. | Hủy lịch, đặt lịch và trạng thái slot là các hợp đồng chức năng này đi sát. |
| Nguyên tắc II | Runtime chỉ `express` và `pg`. Thêm thư viện là một quyết định kiến trúc, không tự thêm ở mức chức năng. | Gửi đề xuất và đếm hạn không được kéo theo thư viện mới khi chưa có quyết định đó. |
| Nguyên tắc III | Route nhận HTTP và gọi service. Service giữ luật và giao dịch, không đụng request/response, không gọi service khác. Repository chỉ có SQL tham số hóa. | Áp khi có thiết kế. Bước này không chia lớp cho chức năng. |
| Nguyên tắc IV | SQL tham số hóa. Không ORM, không query builder, không nối giá trị người dùng vào câu SQL. | Áp khi có thiết kế. |
| Nguyên tắc V | Mọi lần đổi `slots.status` nằm trong một giao dịch, khóa dòng trước khi đọc và ghi. Chuyển trạng thái đơn lẻ dùng lệnh cập nhật có điều kiện. Ràng buộc sống còn có chỉ mục duy nhất ở cơ sở dữ liệu. | Thẻ feature bắt buộc tình huống hai người chấp nhận cùng một slot. HT-GAP-10 là khe hở sửa slot không giao dịch; phần việc mới không lặp khe hở đó. |
| Nguyên tắc VI | Mọi quy tắc mới có mã, nguồn quyết định, và một chỗ chịu trách nhiệm. Thiếu căn cứ thì ghi Cần xác nhận, không tự chốt. | `business-rules.md` phần 2 để trống vì lý do này. |
| Nguyên tắc VII | Tài liệu sai hoặc thiếu thì sửa tài liệu và qua cổng xác nhận trước khi sửa code. | Áp từ bước này trở đi. |
| Nguyên tắc VIII | Mỗi tiêu chí chấp nhận có kiểm thử trỏ tới chính nó. Luồng chạm ràng buộc duy nhất ở cơ sở dữ liệu có kiểm thử đồng thời. | Chưa viết tiêu chí ở bước này. |
| Ràng buộc kỹ thuật | Ngăn xếp cố định: Node.js 20, Express 4, PostgreSQL 16, giao diện HTML/CSS/JavaScript thuần, không framework, không bước build. | Giữ nguyên ngăn xếp. |
| Ràng buộc kỹ thuật | Xác thực demo cố ý yếu. Mọi kiểm tra quyền sở hữu dữ liệu nằm ở service. | Ai được phản hồi một đề xuất, nếu sau này có đề xuất, phải kiểm được ở service. Cách làm chưa thuộc bước này. |
| Ràng buộc kỹ thuật | Lỗi trả cho client bằng tiếng Việt, ngắn, không lộ SQL, tên bảng, hay dấu vết kỹ thuật. HT-GAP-06 không được nhân rộng. | Áp cho mọi lối mới. |
| Ràng buộc kỹ thuật | Khởi tạo và seed chạy lại được nhiều lần, và không ghi đè dữ liệu người dùng hoặc phiên chạy trước đã tạo. HT-GAP-01, HT-GAP-02 không được lặp. | Áp khi có dữ liệu mẫu của chức năng. Bước này không thêm dữ liệu mẫu. |

Múi giờ chưa phải một ràng buộc đã chốt. PostgreSQL và ứng dụng đang chạy UTC; ngày và giờ của slot không kèm múi giờ (HT-GAP-23). Mọi hạn tính bằng phút, và mọi so sánh với giờ khám, chưa có mốc thời gian chuẩn. Cần xác nhận.

## 9. Tiêu chí thành công

Tiêu chí có thể giữ ngay ở bước này:

1. Đăng nhập, phân quyền, đặt lịch, hủy, xác nhận, xem giờ trống và quản lý slot hiện có vẫn đúng HT-BR-01 đến HT-BR-16, và 14 test hiện có vẫn xanh (Nguyên tắc I).

Các kết quả sau là điều yêu cầu thô muốn đạt. Từng kết quả còn phụ thuộc chỗ thiếu ở mục 12, nên chưa thành tiêu chí đo được:

2. Với đúng các sự kiện làm slot khả dụng đã được xác nhận, một bệnh nhân trong danh sách chờ được chỉ ra theo tiêu chí đã được xác nhận. Cần xác nhận.
3. Bệnh nhân đó nhận đề xuất và có một hạn đã biết để phản hồi. Cần xác nhận.
4. Từ chối hoặc không phản hồi dẫn tới người tiếp theo, theo đúng điều kiện đã được xác nhận. Cần xác nhận.
5. Ba tình huống trên thẻ feature có kết quả đã được xác nhận. Cần xác nhận.
6. Xung đột lịch có kết quả đã được xác nhận, và một slot vẫn chỉ có một lịch đang hoạt động (HT-BR-07). Cần xác nhận.
7. Đúng các bên đã được chỉ định nhận đủ thông báo theo nội dung và kênh đã được xác nhận. Cần xác nhận.
8. Thước đo (thời gian nhân viên còn phải thao tác, tỷ lệ slot được nhận, hạn chấp nhận được) chưa có trong nguồn. Cần xác nhận.

## 10. Lệch giữa tài liệu và hiện trạng

Năng lực trong cột “Lời tài liệu” chưa được ghi thành năng lực đang có.

| Mã | Lời tài liệu | Hiện trạng | |
| --- | --- | --- | --- |
| L1 | Yêu cầu thô: đã có danh sách chờ để nhân viên gọi hoặc nhắn từng người. | Không có danh sách chờ, không có đề xuất, không có hạn tự động. CTX-HT-01 §4. | Cần xác nhận. |
| L2 | Yêu cầu thô: gửi đề xuất và thông báo đầy đủ cho tất cả các bên. | Không có thông báo in-app, email hay SMS. CTX-HT-01 §4. `doc/prod.md` §1 không lấy SMS/email làm nhu cầu demo. | Cần xác nhận. |
| L3 | Yêu cầu thô: chọn theo mức độ ưu tiên y tế và theo phù hợp chuyên khoa hoặc bác sĩ. | Hồ sơ bệnh nhân chỉ có tên và số điện thoại. HT-ENT-01. Không có dữ liệu y tế, không có chuyên khoa bệnh nhân mong muốn. | Cần xác nhận. |
| L4 | Yêu cầu thô: bệnh nhân phản hồi trong X phút; thẻ feature nói đề xuất đang đếm thời gian. | Không có tác vụ nền, không có cron, không có hàng đợi. CTX-HT-01 §4. | Cần xác nhận. |
| L5 | Đề bài WB-2, được HT-GAP-21 đối chiếu: có đổi lịch, có thông báo, có Admin, có luật một bệnh nhân không đặt hai lịch trùng giờ, lịch đã xác nhận phải thông báo cho bác sĩ, nhân viên đổi lịch được. | Sáu ý đó không có trong code. HT-GAP-21. | Cần xác nhận. |
| L6 | Khoảng trống nhắc các mã BR của đề bài WB-2 (BR-01, BR-03, BR-06, BR-10, BR-14, BR-16) khi nói về danh sách chờ. | Các mã đó không nằm trong CTX-HT-02. Chúng chưa phải quy tắc của chức năng này. | Cần xác nhận. |
| L7 | `doc/prod.md` §3: thuật toán tối ưu lịch nâng cao nằm ngoài phạm vi demo. | Yêu cầu thô yêu cầu tự động chọn bệnh nhân phù hợp nhất. Hai câu chưa được phân ranh giới. | Cần xác nhận. |
| L8 | HT-BR-09 đang cho hủy cả lịch đã xác nhận. HT-GAP-19: chưa có tài liệu nào nói đây là ý định. | Nếu coi mọi lần hủy là lúc slot “trống đột ngột” thì phạm vi kích hoạt rộng hơn ví dụ “bệnh nhân hủy lịch” trong yêu cầu thô. | Cần xác nhận. |

## 11. Giả định chưa được nguồn xác nhận

Các câu dưới đây là cách đọc có thể xảy ra. Chúng chưa được dùng làm căn cứ, và chưa được ghi vào `business-rules.md`.

1. Có thể đọc ví dụ “bệnh nhân hủy lịch” thành danh sách đầy đủ các cách một slot trở nên khả dụng. Yêu cầu thô chỉ gọi đó là ví dụ. Cần xác nhận.
2. Có thể đọc “chấp nhận đề xuất” thành một lần đặt lịch theo HT-BR-06 (lịch đã đặt, chờ xác nhận, slot chuyển đã đặt). Yêu cầu thô không nói kết quả của việc chấp nhận. Cần xác nhận.
3. Có thể đọc “xung đột lịch” thành luật cấm một bệnh nhân có hai lịch trùng giờ. Luật đó không có trong code (HT-GAP-03). Cần xác nhận.
4. Có thể đọc “tất cả các bên” thành có bác sĩ. Bác sĩ không đăng nhập và không có kênh nhận tin. Cần xác nhận.
5. Có thể đọc một đề xuất đang chờ là đã giữ slot. HT-BR-05 và HT-BR-12 đang để slot còn trống được nhìn thấy và đặt. Cần xác nhận.
6. Có thể đọc hạn “X phút” theo giờ máy chủ UTC. HT-GAP-23: múi giờ chuẩn của dữ liệu chưa được quyết. Cần xác nhận.
7. Có thể đọc các mã BR trong đề bài WB-2 thành quy tắc đã chốt. Chúng không thuộc CTX-HT-02. Cần xác nhận.

## 12. Thông tin còn thiếu

### Kích hoạt

1. Những sự kiện nào làm một slot “trở nên khả dụng” và khiến hệ thống chọn người: bệnh nhân hủy, nhân viên hủy, nhân viên mở lại slot đã chặn, nhân viên thêm slot mới, hay một tập khác. Cần xác nhận.
2. Hủy lịch đã xác nhận có thuộc tập đó không (HT-GAP-19, lệch L8). Cần xác nhận.
3. Slot ở quá khứ, slot đã qua giờ khám, hoặc slot quá sát giờ khám có được đưa vào danh sách chờ không. Hiện trạng vẫn đặt được slot quá khứ (HT-GAP-04) và chưa có mốc “quá sát giờ”. Cần xác nhận.

### Danh sách chờ và cách chọn

4. Bệnh nhân vào danh sách chờ bằng cách nào, ai đưa vào, ai gỡ ra, và một người có thể có nhiều dòng chờ cùng lúc không. Cần xác nhận.
5. Mức độ ưu tiên y tế là gì, lấy từ đâu, ai được gán. Hồ sơ hiện tại không có trường này (L3). Cần xác nhận.
6. Thời gian chờ tính từ mốc nào. Cần xác nhận.
7. “Phù hợp chuyên khoa / bác sĩ” so với dữ liệu nào. Bệnh nhân chưa có chuyên khoa mong muốn trên hồ sơ (L3). Cần xác nhận.
8. Thứ tự giữa ưu tiên y tế, thời gian chờ và độ phù hợp khi các yếu tố không cùng chỉ về một người. Nguồn chưa xếp thứ tự. Cần xác nhận.
9. Không có ai phù hợp, hoặc danh sách rỗng, thì slot và các bên ra sao. Cần xác nhận.

### Đề xuất và phản hồi

10. Đề xuất gửi cho bệnh nhân gồm những thông tin nào. Trên đường đặt lịch hiện có, giá trị hình thức khám lạ bị đổi thành trực tiếp (HT-BR-06, HT-GAP-09). Đề xuất có hình thức khám hay không, và có theo kiểu đổi đó hay không, nguồn chưa nói. Cần xác nhận.
11. Giá trị của X, hạn tính từ lúc nào, và múi giờ dùng để so với giờ khám (HT-GAP-23). Cần xác nhận.
12. Khi bệnh nhân chấp nhận, điều gì xảy ra với đề xuất và với slot. Nguồn chưa nói việc chấp nhận có tạo lịch hẹn hay không. Cần xác nhận.
13. Kết quả khi bệnh nhân từ chối, ngoài việc chuyển người tiếp theo. Cần xác nhận.
14. “Không phản hồi” được nhận biết bằng cách nào. Hiện trạng không có tác vụ nền (L4). Cần xác nhận.
15. Hết mọi người trong danh sách thì slot và các bên ra sao. Cần xác nhận.
16. Nhân viên có được chọn tay, bỏ qua một người, hoặc dừng chuỗi đề xuất không. Cần xác nhận.
17. Một bệnh nhân có thể đang giữ nhiều đề xuất cùng lúc không. Cần xác nhận.

### Xung đột và ba tình huống trên thẻ

18. “Xung đột lịch” gồm những trường hợp nào. HT-BR-07 chỉ nói một slot có một lịch đang hoạt động. HT-GAP-03: một bệnh nhân vẫn đặt được hai lịch trùng giờ ở hai bác sĩ. Cần xác nhận.
19. Hai bệnh nhân chấp nhận cùng một slot gần như đồng thời: từng người thấy kết quả gì. HT-BR-08 chỉ phủ hai lần đặt lịch hiện có. Cần xác nhận.
20. Thông báo gửi thất bại nhưng đề xuất vẫn đang đếm thời gian: đề xuất, hạn, và lượt của người đó xử lý ra sao. Cần xác nhận.
21. Bệnh nhân chấp nhận sau khi đề xuất đã hết hạn: kết quả với người đó và với người đang được xét sau họ. Cần xác nhận.
22. Trong lúc một đề xuất còn hạn, bệnh nhân khác đặt slot đó bằng luồng đặt lịch thường thì đề xuất còn lại ra sao. HT-BR-05 đang cho đặt slot còn trống. Cần xác nhận.
23. Bệnh nhân được đề xuất đang có lịch khác trùng giờ, hoặc đang có lịch ở chính slot đó, thì xử lý ra sao. Hiện trạng không có đổi lịch. Cần xác nhận.

### Thông báo và người chốt

24. “Tất cả các bên” gồm những ai. Cần xác nhận.
25. Kênh thông báo, nội dung tối thiểu, và việc thông báo thất bại có làm đổi trạng thái đề xuất không. L2. Cần xác nhận.
26. Ai có thẩm quyền trả lời các mục trên và chốt quy tắc mới. Hệ thống không có vai quản trị. Cần xác nhận.
27. Ranh giới giữa “chọn bệnh nhân phù hợp nhất” và “thuật toán tối ưu lịch nâng cao” mà `doc/prod.md` §3 để ngoài demo. L7. Cần xác nhận.
