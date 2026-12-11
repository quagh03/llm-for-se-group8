# WB-1 · Human-AI Responsibility Matrix

> Activity 2, bước 2 và bước 3 của `WB-1.pdf`.
> “AI có thể quyết định” nghĩa là việc chạy xong có hiệu lực mà không cần người duyệt. “AI chỉ đề xuất” nghĩa là sản phẩm của AI chưa có hiệu lực cho đến khi người chấp nhận. “Human quyết định” nghĩa là không có đường để AI tự chốt.

## 1. Ma trận trách nhiệm theo phase

| Phase | AI chịu trách nhiệm | Người chịu trách nhiệm | Vì sao |
| --- | --- | --- | --- |
| **Requirement Analysis** | Đọc yêu cầu thô và `context/boi-canh-chung/`. Liệt kê câu mơ hồ, chỗ đề lệch code, phương án luật. Nháp story và tiêu chí Given–When–Then có mã | Chọn luật, ghi nguồn quyết định (ai, khi nào, dựa trên gì), gạch phạm vi ngoài, chấp nhận bộ tiêu chí | Nguyên tắc VI: thiếu thông tin thì dừng và gắn “cần xác nhận”, không tự đặt luật rồi trình bày như đã chốt. *X phút* và thứ tự ưu tiên đang đúng tình trạng đó |
| **Design** | Đề xuất schema, endpoint mới, chỗ móc vào hủy lịch và vào `slots.status`, trong khung ADR đã chấp nhận. Chỉ rủi ro múi giờ, giao dịch, seed | Phê duyệt thiết kế. Quyết định múi giờ chuẩn trước khi có luật hết hạn. Từ chối phương án thêm dependency hoặc đổi hợp đồng cũ | HT-GAP-23 làm mọi phép “còn bao lâu tới giờ khám” lệch nếu chưa có một quyết định giờ. ADR-003 và ADR-004 là quyết định đã đóng, AI không mở lại bằng một đoạn đề xuất |
| **Development** | Viết mã phần mới: route gọi service, service giữ luật và giao dịch, repository giữ SQL tham số hóa. Viết migration thêm bảng. Chỉ diff nào đụng file cũ | Đọc diff, nhất là `appointmentService`, `slotService`, `migrate.js`, `seed.js`, bộ xử lý lỗi. Giữ 14 test cũ xanh. Không nhận mã AI chưa chạy test | Bốn endpoint đọc hiện gọi repository từ route (HT-GAP-20). Đó là lệch đã biết, không phải mẫu để phần danh sách chờ sao chép. Nguyên tắc III cấm service gọi service |
| **Testing** | Nháp ca kiểm thử từ tiêu chí, gồm ca đồng thời cho mọi đường đụng unique index. Chỉ ca nào trong 14 test cũ không còn bảo vệ quy tắc của nó | Duyệt từng ca còn trỏ đúng tiêu chí, không trỏ vào hành vi lỗi. Chạy trên database test, không chạy trên database demo | HT-GAP-14: khuôn test hiện truncate `DATABASE_URL`. HT-GAP-18: nhiều luật không có test. Test mới mà bắt chước khuôn sai sẽ vừa xóa dữ liệu demo vừa làm bộ xanh giả |
| **Code Review** | Báo cáo: SQL nối chuỗi, trạng thái slot đổi ngoài giao dịch, lỗi lộ câu SQL, kiểm tra sở hữu chỉ ở giao diện, seed ghi đè id cố định | Phê duyệt hoặc từ chối. Quyết định một lệch có được phép hay không, và ghi lý do nếu chấp nhận lệch | Auth demo giả mạo được là rủi ro đã chấp nhận có chủ đích (ADR-002, HT-GAP-12). AI hay đề nghị “sửa cho an toàn” bằng JWT. Người phải phân biệt lệch cần chặn và lệch đang là đề bài |
| **Deployment** | Soạn checklist và bản nháp ghi chú phiên bản từ diff đã merge: endpoint mới, luật mới, test mới, việc cũ được giữ | Quyết định lúc nào bản demo dùng chung được thay. Kiểm tra app lên được sau khởi động lại và seed không phá lịch người dùng đã tạo | HT-GAP-01 đã tái hiện: khởi động lại có thể `process.exit(1)`. Người chịu việc đó, không giao cho một lệnh tự động |

## 2. Bước 3 — Từng quyết định thuộc về ai

### Requirement engineering

| Quyết định | AI có thể quyết định | AI chỉ đề xuất | Human quyết định |
| --- | :---: | :---: | :---: |
| Làm rõ yêu cầu | | ✓ | |
| Sinh user story | | ✓ | |
| Sinh acceptance criteria | | ✓ | |
| Ưu tiên trong backlog | | | ✓ |
| Thay đổi business rules | | | ✓ |
| Chấp nhận requirement | | | ✓ |

Làm rõ, story và tiêu chí là bản nháp có cấu trúc. Chúng trở thành yêu cầu chỉ khi người chấp nhận. Đổi luật và xếp ưu tiên đổi thứ tự bệnh nhân được mời, nên là quyết định nghiệp vụ của người, không phải của mô hình.

### System design

| Quyết định | AI có thể quyết định | AI chỉ đề xuất | Human quyết định |
| --- | :---: | :---: | :---: |
| Đề xuất kiến trúc | | ✓ | |
| Chọn công nghệ | | | ✓ |
| Thiết kế API | | ✓ | |
| Thiết kế database | | ✓ | |
| Thiết kế security | | ✓ | |
| Phê duyệt architecture | | | ✓ |

Chọn công nghệ trên repo này không còn là câu mở: ADR-001, ADR-002, ADR-007 đã chấp nhận SQL thuần, auth demo, frontend thuần. Mở lại các ADR là một quyết định kiến trúc mới, người viết ADR mới, người đánh dấu ADR cũ là đã thay thế. API và schema AI được nháp; chúng có hiệu lực sau phê duyệt kiến trúc.

### Development

| Quyết định | AI có thể quyết định | AI chỉ đề xuất | Human quyết định |
| --- | :---: | :---: | :---: |
| Sinh mã nguồn | | ✓ | |
| Refactoring | | ✓ | |
| Sinh tài liệu kỹ thuật | | ✓ | |
| Chỉnh sửa code hiện có | | ✓ | |
| Merge pull request | | | ✓ |
| Commit trực tiếp vào nhánh chính | | | ✓ |

Sinh mã và sửa mã hiện có cùng một mức đề xuất, nhưng sửa mã hiện có đòi người đọc kỹ hơn vì MedBook không có môi trường đệm. Refactor “cho sạch” `updateSlot` hoặc `seed` có thể đổi hành vi đang được 14 test bảo vệ một phần. Commit thẳng vào nhánh chính bỏ qua cửa merge, nên cấm với cả người lẫn AI trong lúc làm tính năng; AI càng không có quyền đó.

### Testing và chất lượng

| Quyết định | AI có thể quyết định | AI chỉ đề xuất | Human quyết định |
| --- | :---: | :---: | :---: |
| Sinh test case | | ✓ | |
| Sinh test data | | ✓ | |
| Phát hiện bug | | ✓ | |
| Đóng bug | | | ✓ |
| Đánh giá test coverage | | ✓ | |
| Quyết định approve phiên bản | | | ✓ |

Phát hiện bug để ở mức đề xuất vì AI hay gắn nhãn “bug” cho chủ đích. Auth demo, mật khẩu plaintext, và `slots.status` phi chuẩn đều có ADR. Đóng bug và approve phiên bản là quyết định người: một bug HT-GAP có thể được chấp nhận để sau (ví dụ HT-GAP-08) miễn là không bị test mới khóa lại như thể đó là luật.

Test data cũng là đề xuất. Seed hiện ghi đè lịch mẫu id 1 và 2. Dữ liệu mẫu cho danh sách chờ phải chèn được nhiều lần và không đụng dòng người dùng đã tạo. AI không được tự chọn chiến lược `UPDATE` theo id cố định.

### Code review và security

| Quyết định | AI có thể quyết định | AI chỉ đề xuất | Human quyết định |
| --- | :---: | :---: | :---: |
| Phát hiện code smell | ✓ | | |
| Đề xuất refactoring | | ✓ | |
| Phát hiện lỗ hổng bảo mật | ✓ | | |
| Chấp nhận security risk | | | ✓ |
| Phê duyệt code review | | | ✓ |

Hai ô “AI có thể quyết định” chỉ có nghĩa: công cụ được chạy và **đăng báo cáo** mà không chờ người bấm. Chúng không sửa cây mã, không gắn nhãn “đã duyệt”, không đóng một rủi ro. Smell và lỗ hổng trên diff là việc đảo được (bỏ comment, chạy lại). Chấp nhận rủi ro auth demo, và chữ ký phê duyệt review, vẫn là của người.

### Deployment và vận hành

| Quyết định | AI có thể quyết định | AI chỉ đề xuất | Human quyết định |
| --- | :---: | :---: | :---: |
| Sinh release note | | ✓ | |
| Đề xuất thời điểm release | | ✓ | |
| Triển khai bản demo dùng chung | | | ✓ |
| Rollback phiên bản | | | ✓ |
| Xử lý incident | | ✓ | |
| Phê duyệt hotfix | | | ✓ |

Rollback không giao cho AI trên MedBook. Cách “quay lại” dễ nghĩ nhất là khởi động lại hoặc `docker compose down -v`. Khởi động lại đụng seed ghi đè (HT-GAP-01, HT-GAP-02). Xóa volume thì mất dữ liệu buổi demo. Cả hai đều cần người nhìn trạng thái rồi mới làm. AI được mô tả triệu chứng và đề xuất lệnh; người chạy lệnh.

## 3. Hai câu thảo luận

### Phase nào tự động hóa được nhiều nhất, phase nào cần người nhiều nhất?

**Tự động hóa nhiều nhất: Development của phần thêm mới, sau khi đặc tả đã khóa, cộng với việc chạy các kiểm tra đã được người duyệt.**

Khi luật, schema, hợp đồng endpoint mới và tiêu chí đã nằm trên giấy, việc sinh repository, route và ca test theo khuôn là việc lặp. Chạy ESLint và 14 test cũ cũng là việc máy làm hết, người chỉ đọc khi đỏ.

**Cần người nhiều nhất: Requirement Analysis.**

Đầu vào cố ý thiếu: *X phút*, cách xếp ưu tiên y tế với thời gian chờ với độ khớp bác sĩ, thế nào là “thông báo đầy đủ” khi hệ thống không có kênh thông báo, hủy lịch đã xác nhận có mở đề xuất hay không. Không có câu trả lời nào nằm trong code để AI suy ra. Suy ra rồi viết tiếp là tạo một sản phẩm bệnh viện không đặt.

Deployment cũng là cửa người, nhưng cửa đó ngắn: một quyết định đi hoặc dừng. Requirement là phase có nhiều quyết định nghiệp vụ hơn cả.

### Ba quyết định luôn do người chịu

| Hạng | Quyết định | Giải thích |
| ---: | --- | --- |
| 1 | **Chấp nhận requirement và mọi thay đổi business rule** | Danh sách chờ sẽ thành luật sống trên lịch khám của bệnh nhân. AI không phải bên được bệnh viện giao quyền chọn “ưu tiên y tế nghĩa là gì”. Nguyên tắc VI yêu cầu mỗi luật có nguồn quyết định. Một luật không có người đứng tên là luật không sửa được khi các phase sau cãi nhau |
| 2 | **Phê duyệt kiến trúc và mọi thay đổi chạm đặt lịch, hủy lịch, `slots.status`, hoặc 16 endpoint hiện có** | Đây là chỗ demo thực sự hỏng được: mất giao dịch, vỡ unique index, đổi mã lỗi làm test và giao diện cùng gãy, hoặc “sửa cho production” bằng JWT và ORM. ADR đã ghi lý do. Người mở ADR thì người phải viết ADR mới |
| 3 | **Merge, approve phiên bản, triển khai và rollback** | Ba việc này làm mã của AI trở thành mã mọi người đang bấm. “14 test xanh” không đủ làm tín hiệu approve: HT-BR-04, HT-BR-11, HT-BR-13 không có test nào. Người approve phải biết bộ xanh đang không chứng minh điều gì, rồi mới quyết |

Ba quyết định này là ba cửa của workflow ở `04-future-state-workflow.md`. Các việc còn lại AI được nháp hoặc được tự chạy báo cáo.
