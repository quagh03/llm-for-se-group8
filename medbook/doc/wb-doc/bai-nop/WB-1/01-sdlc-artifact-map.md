# WB-1 · SDLC Artifact Map và điểm đứt gãy thông tin

> Activity 1 của `WB-1.pdf`. Trả lời đủ bốn bước: chọn thông tin chuyển giao, nhu cầu của từng vai, ba thông tin xuyên suốt, bốn câu thảo luận.
> Mọi kết luận dưới đây bám hiện trạng MedBook đã đối chiếu với code (`context/boi-canh-chung/`, 2026-09-28), không bám phần đề bài mô tả sai hệ thống.

## 1. Quy trình đang dùng khi nhận yêu cầu danh sách chờ

Yêu cầu thô nằm ở `context/yeu-cau-chuc-nang-moi.md`: khi một slot trống đột ngột, hệ thống chọn bệnh nhân phù hợp trong danh sách chờ (ưu tiên y tế, thời gian chờ, đúng chuyên khoa hoặc bác sĩ), gửi đề xuất, bệnh nhân trả lời trong *X phút*; từ chối hoặc im lặng thì sang người kế tiếp; xử lý xung đột lịch và báo cho các bên.

Quy trình công ty vẫn là SDLC truyền thống. Mỗi vai có một AI assistant riêng. Các AI không dùng chung bộ nhớ. AI chỉ biết những gì người đó dán vào prompt.

| Phase | Người chịu trách nhiệm | Việc |
| --- | --- | --- |
| Requirement Analysis | Business Analyst | Nhận yêu cầu bệnh viện, viết luật, story, tiêu chí |
| Design | Architect | Chọn cách dựng trên kiến trúc đang chạy |
| Development | Developer | Viết mã trên codebase Day 1 |
| Testing | Tester | Viết ca kiểm thử và chạy hồi quy |
| Code Review / Release | Technical Lead | Review trước khi đưa vào bản demo |

Hệ thống đích đã chạy: Node.js 20, Express 4, PostgreSQL 16, giao diện HTML/CSS/JS thuần, hai dependency runtime (`express`, `pg`). Hai vai trò `patient` và `staff`. Bác sĩ là dữ liệu, không đăng nhập. Đặt lịch và hủy lịch đã có giao dịch và khóa dòng. Chưa có danh sách chờ, chưa có đổi lịch, chưa có thông báo, chưa có tác vụ nền.

## 2. Bản đồ artifact

Cột **Phải chuyển đi** là thông tin phase sau cần nhận nguyên văn, có mã. Cột **Đứt khi AI chỉ thấy một prompt** là chỗ MedBook đã chứng minh là mất.

| Phase | Artifact tạo ra | Phải chuyển đi | Đứt khi mỗi AI một ngữ cảnh |
| --- | --- | --- | --- |
| **Hiện trạng** (đầu vào, trước khi viết yêu cầu mới) | `doc/prod.md`, ADR-001…007, `context/boi-canh-chung/` (HT-BR-01…16, HT-US, HT-AC, HT-API-01…16, HT-GAP-01…23, nguyên tắc I–VIII) | Luật đang thực thi, khoảng trống, hợp đồng API, ràng buộc | Đề bài WB nói có đổi lịch, thông báo, Admin, luật không trùng giờ. Code không có (HT-GAP-21: 6/20 dòng đề là sai, 3 dòng chỉ đúng một phần) |
| **Requirement** | Quy tắc mới có mã và nguồn quyết định; user story; tiêu chí Given–When–Then; phạm vi ngoài (không JWT, không SMS, không đổi 16 API cũ) | Luật + tiêu chí + ràng buộc nghiệp vụ | *X phút*, thứ tự ưu tiên, và “thông báo đầy đủ” bị AI tự điền. Luật lọc trùng giờ bị tưởng là luật cũ, trong khi HT-GAP-03 chứng minh đặt hai lịch cùng giờ vẫn được |
| **Design** | ADR mới nếu có quyết định mới; schema bảng danh sách chờ / đề xuất; hợp đồng endpoint mới; trách nhiệm route–service–repository; cách xử lý giờ và giao dịch | Ràng buộc thiết kế, API, schema | AI đề xuất hàng đợi, cron, ORM, JWT, vì hệ thống chưa có worker và chưa có thông báo. Múi giờ UTC (HT-GAP-23) làm mọi luật “còn bao lâu tới giờ khám” lệch 7 giờ nếu không được ghi thành quyết định |
| **Development** | Mã mới, migration, seed bổ sung, xử lý lỗi tiếng Việt | Mã, cách xử lý lỗi, giới hạn đã biết, giả định kỹ thuật | AI sửa `bookAppointment` / `updateSlot`, nhân rộng lỗ `PUT` body đè `id` (HT-GAP-07), lỗ sửa slot không giao dịch (HT-GAP-10), lỗi 500 lộ câu PostgreSQL (HT-GAP-06), seed ghi đè dữ liệu mẫu (HT-GAP-01, 02) |
| **Testing** | Ca kiểm thử trỏ đúng tiêu chí; hồi quy 14 test cũ | Tiêu chí, giới hạn đã biết, mã lỗi kỳ vọng | AI viết test bằng cách đọc code nên biến lỗi thành luật: xác nhận lịch không tồn tại trả 409 (HT-GAP-08), `type` lạ bị đổi thành `in_person` (HT-GAP-09). “14 test xanh” không bảo vệ HT-BR-04, HT-BR-11, HT-BR-13 |
| **Review / Release** | Kết luận review đối chiếu nguyên tắc I–VIII; ghi chú phiên bản | Danh sách lệch giữa tài liệu và diff | Review chỉ nhìn diff mới, không nhìn luật và test còn trống. Khởi động lại có thể làm app không lên (HT-GAP-01) nên “deploy lại” không phải cách khôi phục an toàn |

```mermaid
flowchart LR
  HT["Hiện trạng<br/>HT-BR, HT-GAP, ADR"] --> REQ["Requirement<br/>luật mới + AC"]
  REQ --> DES["Design<br/>schema, API mới, ràng buộc"]
  DES --> DEV["Development<br/>mã mới, không sửa hợp đồng cũ"]
  DEV --> TEST["Testing<br/>test từ AC + 14 test cũ"]
  TEST --> REL["Review và release<br/>người phê duyệt"]

  HT -.->|mất: những gì hệ thống không có| REQ
  REQ -.->|mất: X phút, thứ tự ưu tiên, nguồn quyết định| DES
  DES -.->|mất: giao dịch, múi giờ, cấm dependency| DEV
  DEV -.->|mất: lỗi nào là lỗi, lỗi nào là luật| TEST
```

Nét đứt là thông tin dễ rơi khi assistant phase sau không nhận artifact phase trước.

## 3. Bước 1 — Ba thông tin chuyển sang phase kế tiếp

Đề cho một rổ thông tin mỗi phase và bắt chọn đúng ba mục làm đầu vào cho AI ở bước chuyển.

### 3.1. Requirement → Design

| Hạng | Thông tin | Vì sao đây là đầu vào của kiến trúc |
| ---: | --- | --- |
| 1 | **Business rules** | Danh sách chờ là một bó luật: ai được chọn, hết hạn thì sao, trùng lịch thì sao, hủy lịch đã xác nhận có kích hoạt đề xuất không (HT-GAP-19 chưa chốt). Kiến trúc của MedBook đã có 16 luật đang chạy (HT-BR-01…16). Luật mới không được mâu thuẫn các luật đó. Mục tiêu kinh doanh (“dùng slot trống tốt hơn”) không đủ để chọn bảng, khóa, hay giao dịch |
| 2 | **Business constraints** | Stack đóng: không JWT, không ORM, không thư viện runtime mới, không phá 16 endpoint, hai vai trò, bác sĩ không đăng nhập, chưa có worker, chưa có kênh thông báo. Đây là thứ quyết định thiết kế được phép trông như thế nào. Story không mang được các cấm này |
| 3 | **Acceptance criteria** | Tiêu chí Given–When–Then buộc thiết kế phải kiểm được: một slot trống, đúng một đề xuất đang chờ; hết hạn thì sang người sau; đặt trùng một slot vẫn chỉ một người thắng (HT-BR-07, HT-BR-08). Story viết “chọn người phù hợp nhất” vẫn để AI tự bịa thứ tự ưu tiên |

Ưu tiên, stakeholder, user story vẫn được viết ra, nhưng không nằm trong ba mục chuyển cho AI thiết kế. Stakeholder thật chỉ có bệnh nhân và nhân viên. Admin và bác sĩ trong lời đề là mô tả lệch (HT-GAP-21), nên nếu đưa “danh sách stakeholder của đề” sang design mà không ghi chú lệch, AI sẽ thiết kế đăng nhập cho bác sĩ.

### 3.2. Design → Development

| Hạng | Thông tin | Vì sao lập trình cần đúng ba mục này |
| ---: | --- | --- |
| 1 | **Design constraints** | Nguyên tắc I–VIII và ADR-001…007: SQL tham số hóa, không nhảy tầng, service không gọi service, đổi `slots.status` phải trong giao dịch có `SELECT … FOR UPDATE`, ràng buộc sống còn phải có unique index. Thiếu mục này, AI viết theo thói quen: thêm ORM, gọi repository từ route (mẫu lệch HT-GAP-20), sửa slot theo kiểu đọc-rồi-ghi (HT-GAP-10) |
| 2 | **API contracts** | Hợp đồng cũ đóng băng về request, response và mã lỗi (nguyên tắc I). Hợp đồng mới phải theo khuôn `{ "data" }` / `{ "error": "tiếng Việt" }`, 201 khi tạo, 409 khi xung đột. Không có hợp đồng, AI sửa `PUT /api/slots/:id` hoặc bịa mã lỗi mới cho luồng cũ |
| 3 | **Database schema** | Sáu bảng hiện có, `slots.status` cố ý phi chuẩn (ADR-003), một slot một lịch hoạt động bằng unique index từng phần (ADR-004), lịch hẹn không trỏ thẳng bác sĩ. Schema danh sách chờ phải nối vào `patients` và `slots` theo các khóa này. Thiếu schema, AI thêm `doctor_id` trùng vào lịch hẹn hoặc suy trạng thái slot chỉ từ bảng lịch |

Technology stack đã nằm trong design constraints (một câu: Node 20, Express 4, PostgreSQL 16, hai dependency). Tách thành một mục riêng làm mất một chỗ cho schema hoặc hợp đồng API. Security design cũng gói trong ràng buộc: auth demo cố ý yếu (ADR-002), kiểm quyền sở hữu phải ở service.

### 3.3. Development → Testing

Ba mục lấy từ rổ artifact của Development. Tiêu chí chấp nhận không nằm trong rổ đó; chúng phải đã được mang xuyên suốt từ Requirement (mục 5), và tester được quyền từ chối viết test nếu không thấy tiêu chí.

| Hạng | Thông tin | Vì sao kiểm thử cần đúng ba mục này |
| ---: | --- | --- |
| 1 | **Known limitations** | Danh sách HT-GAP nói rõ hành vi nào là lỗi, hành vi nào chưa có luật. Tester dùng nó để khỏi biến lỗi thành kết quả mong đợi, và để biết “14 test xanh” bảo vệ được gì (4 quy tắc đủ, 9 quy tắc một phần, 3 quy tắc không có test — `09-truy-vet.md`) |
| 2 | **Exception handling** | Ca ngoại lệ của MedBook là hợp đồng: 400 thiếu trường, 401 thiếu header, 403 sai vai hoặc hủy lịch người khác, 404 không thấy lịch hoặc slot, 409 slot đã đặt hoặc lịch đã hủy. Lỗi 500 hiện lộ `error.message` của PostgreSQL (HT-GAP-06). Test endpoint mới phải khẳng định thông báo tiếng Việt, không khẳng định câu SQL |
| 3 | **Source code** | Test tích hợp gọi HTTP thật vào Express (`tests/api.test.js`). Mã cho biết đường dẫn, header `X-Demo-User-Id`, và chỗ seed reset trước mỗi test. Mã là bản đồ để gọi hệ thống. Mã không phải đặc tả: nguyên tắc VIII cấm viết test bằng cách nhìn code rồi chép lại hành vi |

Logging và configuration đứng sau ba mục này. Configuration vẫn phải được tester biết một ý: `npm test` truncate mọi bảng trên `DATABASE_URL` hiện hành, mặc định trỏ database phát triển (HT-GAP-14). Ý đó thuộc known limitations.

## 4. Bước 2 — Mỗi vai vỡ ở đâu nếu thiếu một thông tin

### Developer — cần nhất bộ quy tắc nghiệp vụ đã tách luật và lỗi

Thiếu HT-BR và HT-GAP, AI lập trình làm những việc sau trên MedBook:

- Thêm luật “một bệnh nhân không có hai lịch trùng giờ” vì đọc đề, rồi đụng luồng đặt đang chạy. Luật đó không có trong code lẫn `doc/prod.md` (HT-GAP-03, đã đặt thử hai slot cùng giờ và cả hai trả 201).
- Dựng gửi email, SMS, cron vì câu “thông báo” và “trong X phút”, trong khi repo cấm dependency runtime mới và không có worker.
- Sửa seed để “reset cho sạch”, lặp lại lỗi khởi động lại: lịch mẫu bị ghi đè, hai lịch hoạt động trên một slot, process thoát (HT-GAP-01, HT-GAP-02).
- Mở lại slot đang có lịch, hoặc cập nhật trạng thái ngoài giao dịch, phá ADR-004.

Kết quả trông chạy. Mười bốn test cũ có thể vẫn xanh, vì các test đó không phủ luật bị đụng (mục 4 của `09-truy-vet.md`).

### Tester — cần nhất tiêu chí chấp nhận, kèm giới hạn đã biết

Thiếu tiêu chí, AI kiểm thử lấy code làm đáp án. Hệ quả cụ thể:

- Khẳng định xác nhận một mã lịch không tồn tại phải trả 409 (HT-GAP-08). Sau này sửa thành 404 thì test “xanh” bị gãy, và người ta tưởng hồi quy hỏng.
- Khẳng định `type: "weird"` được phép và thành `in_person` (HT-GAP-09).
- Không viết ca hủy lịch của người khác, hủy hai lần, tìm bác sĩ, danh sách lịch, đặt đồng thời bởi hai người dùng khác nhau (HT-GAP-18). Điều kiện “14 test cũ vẫn xanh” thành một câu an toàn giả.

Thiếu luôn known limitations thì tester còn viết test mới theo khuôn `truncate … restart identity` trên database đang demo (HT-GAP-14).

### Architect — cần nhất ràng buộc và bản đồ những gì hệ thống không có

Thiếu `10-nguyen-tac-va-rang-buoc.md` và HT-GAP-21, AI kiến trúc đề xuất một nền khác: dịch vụ thông báo, hàng đợi, JWT, vai Admin, màn hình bác sĩ, ORM. Bản thiết kế đó không gắn được vào `docker compose up` của buổi học.

Thiếu HT-GAP-23, thiết kế “hết hạn sau X phút” và “không đề xuất nếu quá sát giờ khám” so sánh `date + start_time` với `now()` UTC, lệch đúng múi giờ máy người dùng (UTC+7). Đây là quyết định phải chốt trước khi có bảng đề xuất, không phải chi tiết để lập trình tự xử lý.

## 5. Bước 3 — Ba thông tin giữ xuyên suốt mọi phase

| Hạng | Thông tin | Vì sao phải còn nguyên từ requirement tới release |
| ---: | --- | --- |
| 1 | **Quy tắc nghiệp vụ có mã, có nguồn, tách khỏi hành vi ngẫu nhiên** | HT-BR là luật. HT-GAP là lỗi hoặc chỗ chưa có luật. Trộn hai loại này làm AI “bảo vệ” lỗi bằng test, hoặc “sửa” một luật đang có chủ ý (ví dụ auth demo, ADR-002). Luật mới của danh sách chờ chỉ được thêm khi có người chốt và có mã; mã bỏ thì ghi bỏ, không tái sử dụng |
| 2 | **Tiêu chí chấp nhận truy được về quy tắc** | Đây là chuẩn duy nhất để viết test (nguyên tắc VIII). Story thì quá thưa để chặn hồi quy. Code thì quá muộn và đang chứa lỗi. MedBook hiện có 54 tiêu chí hiện trạng nhưng nhiều tiêu chí chỉ mới được probe, chưa có test — khoảng trống đó phải được nhìn thấy ở mọi phase, không chỉ ở buổi kiểm thử |
| 3 | **Ràng buộc thiết kế và bất biến kỹ thuật** | Nguyên tắc I–VIII: không đổi hợp đồng đang chạy, không thêm dependency, không nhảy tầng, SQL tham số hóa, đổi trạng thái slot trong giao dịch, lỗi tiếng Việt không lộ SQL, seed không ghi đè dữ liệu người dùng. Ràng buộc này có hiệu lực với requirement, thiết kế, task và code. Một phase làm rơi chúng là phase sau được quyền bịa giải pháp |

Ba mục này là gói ngữ cảnh tối thiểu dán vào mọi prompt, kể cả prompt review. Source code, schema và hợp đồng API là hiện thân của chúng ở từng phase, không thay được chúng.

## 6. Bước 4 — Thảo luận

### Câu 1. Phase nào tạo ra nhiều thông tin quan trọng nhất?

**Requirement Analysis**, tính cả việc đối chiếu yêu cầu với hiện trạng.

Luật, tiêu chí và ràng buộc nghiệp vụ sinh ra ở đây. Design và code của một tính năng mới viết lại được nếu ba thứ đó còn. Ngược lại, một luật bịa ở bước này (“ưu tiên y tế đứng trước thời gian chờ”, “X = 15”, “hủy lịch đã xác nhận cũng phát đề xuất”) sẽ thành schema, thành test, thành hành vi người dùng, và rất khó gỡ vì mỗi phase đều tưởng đó là sự thật.

Với MedBook, phase này còn phải sản xuất một loại thông tin nữa: **hiện trạng phủ định**. Đề viết “đổi lịch”, “thông báo”, “Admin”, “không đặt hai lịch trùng giờ”. Repo không có các thứ đó. Artifact quan trọng nhất của BA không phải là viết thêm story, mà là danh sách đã đối chiếu: cái nào hệ thống đang làm, cái nào đề nói nhưng code không có, cái nào còn `[CẦN XÁC NHẬN]`.

### Câu 2. Thông tin nào dễ mất nhất khi chuyển giao?

**Ranh giới giữa luật có chủ ý và hành vi tình cờ, cùng với lý do của quyết định.**

User story và tên màn hình sống được trong ticket vì chúng ngắn. Những gì mất thường là:

- Phủ định: không có thông báo, không có worker, không có luật trùng giờ, bác sĩ không đăng nhập.
- Ngoại lệ: 409 so với 404, hủy được cả lịch đã xác nhận, `type` lạ bị ép thành trực tiếp.
- Lý do: vì sao `slots.status` được lưu dù suy ra được (ADR-003), vì sao mật khẩu để plaintext (ADR-002), vì sao phải khóa dòng (ADR-004).

AI phase sau không hỏi “vì sao không có”. Nó thấy một câu trong đề và điền cho đủ.

### Câu 3. Nguyên nhân rework lớn nhất

**Mỗi phase prompt một AI bằng một lát cắt khác nhau của cùng một bài toán, rồi tin sản phẩm của phase trước là đầy đủ.**

Trên case này đã có sẵn một lần rework tiềm ẩn, trước cả khi viết mã danh sách chờ:

- AI của BA đọc đề và sinh story có đổi lịch, thông báo cho bác sĩ, vai Admin.
- AI của architect đọc story đó và thêm kênh thông báo cùng một job hết hạn.
- AI của developer đọc code và thấy hủy lịch chỉ trả slot về `available`, không có chỗ móc đề xuất.
- AI của tester đọc code vừa viết và khóa hành vi đó bằng test.

Bốn bản không cùng một hệ thống. Ghép lại phải viết lại requirement, rồi viết lại thiết kế, rồi viết lại test. `08-khoang-trong.md` gọi đúng bệnh này ở HT-GAP-21. Nguyên tắc VII (tài liệu trước, code sau) là cách chặn vòng đó: lệch thì dừng, sửa tài liệu, rồi mới sửa code.

### Câu 4. Assistant nào khó nhất khi mỗi phase một AI?

**Assistant của Tester.**

Nó đứng cuối chuỗi diễn giải lại. Đến lượt nó, “X phút” có thể đã thành 15 ở design và thành 30 ở code. Nó bị hỏi “viết test cho mã này”. Nếu nó chỉ thấy mã, nó làm đúng việc sai: mô tả lại hành vi đang có, gồm cả lỗi. MedBook cho thấy việc đó đã xảy ra ở mức độ nhỏ với chính bộ test hiện tại — ba quy tắc không có test, chín quy tắc chỉ được bảo vệ một phần, trong khi định nghĩa xong việc của buổi sau là “14 test cũ vẫn xanh”.

Assistant của Developer gây thiệt hại đắt nhất khi ngữ cảnh thiếu, vì nó đụng `appointmentService` và `slots.status`. Assistant của Tester mới là vai khó làm đúng: tín hiệu “đúng” (test xanh) xuất hiện cả khi tiêu chí đã trôi.

## 7. Một slide của Activity 1

**Chuyển giao**

- Requirement → Design: business rules, business constraints, acceptance criteria.
- Design → Development: design constraints, API contracts, database schema.
- Development → Testing: known limitations, exception handling, source code. Tiêu chí chấp nhận phải đi kèm, nếu không tester từ chối viết test.

**Thiếu thì vỡ**

- Developer thiếu luật đã tách HT-BR / HT-GAP: bịa luật trùng giờ, thêm worker, ghi đè seed.
- Tester thiếu tiêu chí: khóa HT-GAP-08 và HT-GAP-09 thành test.
- Architect thiếu ràng buộc và bản đồ “không có”: thiết kế JWT, ORM, thông báo, vai Admin.

**Ba thông tin xuyên suốt:** quy tắc có mã và có nguồn; tiêu chí truy về quy tắc; ràng buộc I–VIII cùng các ADR đang chấp nhận.

**Bốn kết luận:** thông tin quan trọng nhất sinh ở requirement (kèm đối chiếu hiện trạng); dễ mất nhất là phủ định và lý do quyết định; rework đến từ nhiều AI không cùng một gói ngữ cảnh; assistant kiểm thử là vai khó làm đúng nhất.
