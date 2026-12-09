# WB-1 · Future-State Workflow

> Activity 2, bước 4 của `WB-1.pdf`, cộng với quy trình làm việc nhóm sẽ dùng từ Day 2 trở đi.
> Human-in-the-loop (HITL): AI tạo xong, người phải xem và chấp nhận **trước khi** kết quả được dùng.
> Human-on-the-loop (HOTL): AI tự làm và kết quả có hiệu lực, người giám sát, can thiệp khi cảnh báo hoặc khi kiểm tra độc lập thất bại.

## 1. HITL hay HOTL cho từng tình huống trong đề

Cột chọn là mức **phù hợp với MedBook ở Day 1**, không phải mức câu chữ của tình huống gợi ý. Vài tình huống trong đề mô tả một mức tự động mà repo này chưa đủ điều kiện để nhận.

| Tình huống | HITL | HOTL | Kết luận |
| --- | :---: | :---: | --- |
| AI sinh user story, BA kiểm tra trước khi dùng | ✓ | | Story chưa được dùng cho design cho đến khi BA bỏ những story gán vai cho bác sĩ hoặc Admin |
| AI sinh acceptance criteria, BA phê duyệt | ✓ | | Tiêu chí là nguồn viết test. Một tiêu chí chép HT-GAP-09 (“`type` lạ vẫn thành công”) sẽ khóa lỗi thành luật nếu không có người đọc |
| AI đề xuất kiến trúc, Architect phê duyệt | ✓ | | Đề xuất chưa thành ADR. Người duyệt mới được đưa vào prompt của developer |
| AI sinh mã nguồn, Developer review trước khi merge | ✓ | | Mọi diff, kể cả file mới, đi qua review. Diff đụng đặt lịch, hủy, slot, migrate, seed phải được đọc hết |
| AI review pull request, developer chỉ kiểm tra các cảnh báo | | ✓ | Hợp với việc **đăng cảnh báo**. Không hợp với việc coi “AI không kêu” là đã duyệt. Phê duyệt review vẫn là cửa người ở ma trận trách nhiệm |
| AI sinh unit test, developer chỉ xem khi test thất bại | ✓ | | Chưa được chuyển HOTL. Test trên MedBook đang thiếu phủ (3/16 quy tắc không có test). Developer chỉ nhìn khi đỏ sẽ không thấy test viết sai nhưng vẫn xanh, tức là test đã biến lỗi thành kết quả mong đợi |
| AI tự động sinh tài liệu kỹ thuật | ✓ | | Chưa được HOTL. `doc/prod.md` và đề bài đã lệch code (HT-GAP-20, HT-GAP-21). Tài liệu tự sinh mà không đối chiếu sẽ thành nguồn cho AI buổi sau, và lệch được nhân lên |
| AI tự động deploy bản demo dùng chung | ✓ | | Giữ HITL: người triển khai. Repo không có môi trường đệm. Deploy tự động không có cửa approve phiên bản |
| AI tự động rollback khi phát hiện lỗi | ✓ | | Giữ HITL. Rollback “dễ” nhất trên hệ thống này là khởi động lại hoặc xóa volume. Khởi động lại có thể làm process thoát vì seed ghi đè (HT-GAP-01). Xóa volume mất dữ liệu demo. AI được đề xuất lệnh; người xem trạng thái rồi mới chạy |

Tóm lại: chín tình huống thì tám ở lại HITL. Một tình huống được HOTL là **AI review để gắn cảnh báo**. Ô “sinh test, người chỉ xem khi thất bại” và ô “tự sinh tài liệu” là hai chỗ nhóm cố ý đi ngược gợi ý tự động trong đề, vì chính codebase đã cho thấy hai việc đó tạo context drift.

## 2. Ba hoạt động luôn ở Human-in-the-loop

| # | Hoạt động | Cửa chặn |
| ---: | --- | --- |
| 1 | Chấp nhận quy tắc nghiệp vụ và bộ tiêu chí chấp nhận | Không có mã luật và tiêu chí đã được người ký, không mở prompt thiết kế hay prompt code |
| 2 | Phê duyệt thiết kế có đụng schema, `slots.status`, giao dịch đặt/hủy, hoặc hợp đồng API | Không có ADR hoặc phụ lục thiết kế đã duyệt, không viết migration |
| 3 | Review mã rồi mới merge, đặc biệt diff đụng luồng cũ | Không merge khi 14 test cũ đỏ, khi có SQL nối chuỗi, hoặc khi seed còn đường ghi đè dữ liệu người dùng |

Ba hoạt động này trùng ba quyết định người giữ ở `03-human-ai-responsibility-matrix.md`. Chúng không được nâng lên HOTL chỉ vì một mô hình mới hơn trả lời đúng nhiều hơn. Chúng đổi nghĩa của sản phẩm hoặc đổi hệ thống đang chạy.

## 3. Ba hoạt động chuyển sang Human-on-the-loop

Chỉ những việc đảo được, và đã có một kiểm tra không do chính AI đó tự chấm.

| # | Hoạt động | Điều kiện để người chỉ còn giám sát | Người can thiệp khi |
| ---: | --- | --- | --- |
| 1 | Chạy ESLint và đúng 14 test tích hợp cũ trên database test | Lệnh, database (`medbook_test`, không phải database demo), và danh sách 14 test đã được người khóa. Job chỉ đăng đạt hoặc không đạt | Job đỏ, hoặc job bị sửa để trỏ `DATABASE_URL` của demo (HT-GAP-14) |
| 2 | AI review pull request và gắn cảnh báo (smell, SQL nối chuỗi, đổi trạng thái slot ngoài giao dịch, lỗi lộ câu SQL) | Bộ quy tắc review là nguyên tắc I–VIII, viết sẵn, không để AI tự thêm luật giữa chừng. Cảnh báo không tự sửa code | Cảnh báo đụng file cũ mà người chưa đọc, hoặc AI đề nghị đổi ADR-002 (thay auth demo bằng JWT) |
| 3 | Sinh bản nháp mô tả từ schema và hợp đồng **đã phê duyệt** (liệt kê cột, mã lỗi, ví dụ request) | Đầu vào chỉ là artifact đã duyệt, không phải là “hãy viết lại hệ thống cho đầy đủ”. Nháp không được commit thành tài liệu nguồn cho đến khi người đối chiếu một lần | Nháp thêm đổi lịch, thông báo, Admin, hoặc mô tả một HT-GAP như thể đó là luật |

Việc sinh test **mới** không nằm trong ba mục này. Test mới vẫn HITL cho đến khi từng ca trỏ được về một tiêu chí người đã chấp nhận. Sau lần duyệt đó, việc **chạy lại** các ca ấy mới được đưa vào mục 1.

## 4. Điều gì quyết định được nâng từ HITL lên HOTL

Độ chính xác của mô hình không đủ. MedBook đã có những kết quả “đúng” theo một nghĩa hẹp — 14 test xanh — trong khi luật không được bảo vệ. Tiêu chí dưới đây là điều kiện **trước khi** một hoạt động rời HITL.

| Tiêu chí | Chọn | Ghi chú cho case này |
| --- | :---: | --- |
| AI có độ chính xác cao và ổn định | | Cần, nhưng đứng sau ba tiêu chí đã chọn. Chính xác trên prompt sai vẫn ra sản phẩm sai |
| AI có confidence score rõ ràng | | Hữu ích khi có. Không thay được một test độc lập. Điểm tự tin của mô hình không phát hiện test viết nhầm nhưng vẫn xanh |
| AI có khả năng giải thích kết quả | | Nên có trong bản nháp. Giải thích hay vẫn có thể biện minh cho một luật AI vừa bịa |
| Có cơ chế audit log | | Repo **chưa có** nhật ký thao tác. Muốn HOTL trên một đường đổi lịch thật thì phải có vết trước. Day 1 không bịa là đã có |
| Có khả năng rollback khi xảy ra lỗi | ✓ | Rollback phải thực sự đảo được việc đó. Khởi động lại MedBook không đạt tiêu chí này (HT-GAP-01) |
| Có dữ liệu lịch sử đủ lớn | | Case demo có 12 slot và 2 lịch mẫu. Không lấy “đủ data” làm điều kiện cho một luật nghiệp vụ |
| Có cơ chế human feedback liên tục | | Cần cho giai đoạn sau, khi đã có người dùng thật. Buổi học chưa có vòng đó |
| Có quy trình kiểm soát chất lượng độc lập với AI sinh sản phẩm | ✓ | Test viết từ tiêu chí, lint, và người duyệt cửa. Bộ kiểm tra không được do cùng một prompt vừa sinh mã vừa tự chấm |
| Quyết định có mức độ rủi ro thấp | ✓ | Không đổi luật nghiệp vụ, không đụng hợp đồng 16 endpoint, không đụng giao dịch đặt/hủy |
| Quyết định dễ khôi phục nếu sai | ✓ | Gộp với rollback: xóa một comment review thì dễ; khôi phục lịch đã bị seed ghi đè thì không |

Ba tiêu chí quan trọng nhất, theo thứ tự:

1. **Quyết định có mức độ rủi ro thấp.** Việc đó không chọn luật khám bệnh, không sửa API đang chạy, không đổi `slots.status` ngoài một thiết kế đã duyệt.
2. **Quyết định dễ khôi phục nếu sai, và cách khôi phục đã được thử.** Với MedBook, “chạy lại container” chưa phải một cách khôi phục đã đạt.
3. **Có kiểm soát chất lượng độc lập.** Ca kiểm thử truy về tiêu chí người đã chấp nhận. AI sinh mã không được là bên duy nhất tuyên bố mã đúng.

Khi thiếu một trong ba, hoạt động ở lại HITL dù mô hình có vẻ chắc.

## 5. Nguyên tắc quản trị

Các câu để trống trong đề, điền bằng ràng buộc đã có trong `context/boi-canh-chung/10-nguyen-tac-va-rang-buoc.md`.

**AI chỉ được phép tự động quyết định khi** việc đó rủi ro thấp, đảo được bằng một cách đã thử, không đổi quy tắc nghiệp vụ, không đổi request/response/mã lỗi của endpoint đang chạy, và có một kiểm tra độc lập (lint, test đã duyệt, hoặc người đang theo dõi báo cáo).

**Các quyết định liên quan đến nghiệp vụ phải** do người chốt, mỗi quy tắc có một mã ổn định và một nguồn quyết định. AI được liệt kê phương án và chỗ còn `[CẦN XÁC NHẬN]`. AI không được điền *X phút* hay thứ tự ưu tiên rồi viết tiếp như thể bệnh viện đã chọn.

**Các quyết định liên quan đến kiến trúc, chất lượng và an toàn phải** do người phê duyệt trước khi mã dựa trên chúng được merge. Phê duyệt nghĩa là đối chiếu ADR-001…007 và nguyên tắc I–VIII: SQL thuần có tham số, auth demo giữ nguyên, kiểm quyền sở hữu ở service, đổi trạng thái slot trong giao dịch có khóa dòng, unique index là lớp chặn cuối, lỗi tiếng Việt không lộ câu SQL, seed không ghi đè dữ liệu người dùng.

**Mọi quyết định do AI thực hiện cần** để lại vết người khác đọc lại được: prompt đã dùng gói ngữ cảnh nào, diff nào, test nào, cảnh báo nào. Một kết quả không truy được về tiêu chí thì chưa được tính là xong.

**Trong trường hợp AI và con người có kết quả khác nhau,** lấy kết quả người đã chốt. Ghi bất đồng vào tài liệu trước khi sửa code. Nếu đang viết code mà thấy tài liệu sai, dừng code, sửa tài liệu, đưa lại qua đúng cửa duyệt của tài liệu đó, rồi mới sửa code (nguyên tắc VII).

## 6. Quy trình từ Day 2 trở đi

Gói ngữ cảnh dùng chung, dán vào **mọi** prompt, gồm cả prompt review:

1. Ba thông tin xuyên suốt: luật có mã (HT-BR và luật mới), tiêu chí chấp nhận, ràng buộc I–VIII.
2. Phụ lục hiện trạng vừa đủ cho việc đang làm: HT-GAP liên quan, schema, hợp đồng endpoint sẽ đụng.
3. Câu cấm cố định: không thêm dependency runtime, không đổi 16 endpoint cũ, không viết test bằng cách chép hành vi lỗi, không `UPDATE` seed đè dữ liệu người dùng.

```mermaid
flowchart TD
  CTX["Gói ngữ cảnh dùng chung<br/>luật, tiêu chí, ràng buộc, HT-GAP liên quan"]
  A["1. Requirement HITL<br/>AI đối chiếu và nháp<br/>Người chốt luật và tiêu chí"]
  B["2. Design HITL<br/>AI nháp schema và API mới<br/>Người phê duyệt, ghi ADR nếu đổi quyết định cũ"]
  C["3. Development HITL<br/>AI viết phần mới<br/>Người đọc diff đụng luồng cũ"]
  D["4. Testing HITL cho ca mới<br/>AI nháp test từ tiêu chí<br/>Người kiểm truy vết rồi mới nhận ca"]
  E["5. Kiểm tra HOTL<br/>Lint + test đã duyệt<br/>Người chỉ vào khi đỏ"]
  F["6. Review<br/>AI gắn cảnh báo HOTL<br/>Người phê duyệt merge"]
  G["7. Release HITL<br/>Người triển khai<br/>AI chỉ soạn ghi chú và checklist"]

  CTX --> A --> B --> C --> D --> E --> F --> G
  G -.->|lệch tài liệu hoặc lệch luật| A
```

Quy tắc dừng, áp dụng ở mọi ô:

- Thiếu nguồn cho một luật mới thì dừng ở ô 1, ghi câu hỏi cần xác nhận, không thiết kế tiếp.
- Thiết kế đòi dependency mới, worker, JWT, hoặc sửa mã lỗi cũ thì quay lại ô 2, không “làm tạm” trong code.
- Test mới không trỏ được một tiêu chí thì không được tính vào định nghĩa xong.
- Mười bốn test cũ đỏ thì phần việc chưa xong, dù tính năng mới có vẻ đúng.
- Khởi động lại bản demo dùng chung không được dùng như nút rollback cho đến khi seed hết ghi đè (HT-GAP-01, HT-GAP-02).

## 7. Một slide của Activity 2

**Ma trận trách nhiệm:** AI nháp và đối chiếu ở mọi phase. Người giữ requirement, phê duyệt kiến trúc, merge và release.

**Ba quyết định của người:** chốt luật nghiệp vụ; duyệt mọi thay đổi đụng đặt/hủy/slot/API cũ; merge và triển khai.

**Ba việc luôn HITL:** chốt luật và tiêu chí; duyệt thiết kế; review rồi mới merge.

**Ba việc chuyển HOTL:** chạy lint và 14 test cũ trên database test; AI gắn cảnh báo trên pull request; nháp mô tả từ schema và API đã duyệt.

**Quản trị:** AI tự quyết chỉ khi rủi ro thấp, đảo được, và có kiểm tra độc lập. Lệch giữa AI và người thì theo người, sửa tài liệu trước, sửa code sau.
