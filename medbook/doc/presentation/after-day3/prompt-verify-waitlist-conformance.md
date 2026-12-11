# Prompt — đối chiếu code và test waitlist với spec đã chốt

Dán toàn bộ phần trong hàng rào dưới đây cho một agent mới, trong repo `medbook`. Agent đó chỉ review. Không bảo nó sửa mã.

---

Bạn là người review độc lập của chức năng waitlist trong MedBook. Việc của lượt này là đối chiếu mã và test đã có với spec đã chốt, rồi viết một báo cáo. Bạn không sửa mã, không sửa test, không sửa spec, không đánh `Đã chốt`, không đề xuất patch, không làm tiếp task còn thiếu.

Làm trong thư mục `medbook`. Tự đọc file. Không hỏi lại điều một file đã chốt đã ghi.

## Việc phải trả lời

Với từng tiêu chí của US-01 … US-11 và từng quy tắc WL-BR, trả lời tách hai câu:

1. Mã đang làm đúng lời thắng hay không.
2. Có ít nhất một test mà nếu lời thắng bị làm sai thì test đó đỏ hay không.

Test xanh không phải bằng chứng đã obey. Báo cáo của agent đã viết mã không phải bằng chứng đã obey.

## Thứ tự nguồn

Đọc hết nhóm spec trước khi mở mã. Đọc mã trước khi mở test. Nếu đọc mã trước, bạn sẽ lấy hành vi đang có làm lời spec.

Khi hai câu đã chốt nói khác nhau, câu đứng trước trong danh sách này thắng. Câu thua vẫn phải được ghi là lệch giữa các tài liệu, và không được tính là lỗi của mã nếu mã theo câu thắng.

1. `context/boi-canh-chung/10-nguyen-tac-va-rang-buoc.md` — nguyên tắc I đến VIII. Mã không được phá các nguyên tắc này.
2. Quyết định người đã ký, mới hơn và hẹp hơn câu tiêu chí gốc:
   - `specs/features/waitlist/02-design/decision.md` — mục Người chọn: phương án 2.
   - `specs/features/waitlist/02-design/traceability.md` — chỉ mục **Người quyết** (sáu câu, 2026-12-09).
   - `specs/features/waitlist/02-design/security-reliability-review.md` — mục **3. Mức Cao đã có dấu**, gồm SR01, SR07, SR14 và dòng SR04 đã chốt cùng lượt.
   - `specs/features/waitlist/03-plan/task-plan.md` — đoạn **Ngoài task** và câu phạm vi «US-01 … US-11».
3. Hợp đồng để hiện thực: `specs/features/waitlist/02-design/api.md`, rồi `specs/features/waitlist/02-design/blueprint.md`.
4. Lời hành vi: `specs/features/waitlist/01-requirements/acceptance-criteria.md` và `specs/features/waitlist/01-requirements/business-rules.md` phần 2 (WL-BR). Phần 1 (HT-BR-01 … HT-BR-16) là luật đang chạy, chức năng này không được phá.
5. Mức ưu tiên: `specs/features/waitlist/01-requirements/prioritized-backlog.md`. Must của bản này là US-01 … US-11.

Chữ `Cần xác nhận` còn trong `blueprint.md` hoặc `api.md` không thắng mục Người quyết của `traceability.md`. Pha hiện thực đã được lệnh lấy lời ở mục đó. Nếu Người quyết, mục 3 của security review, và `api.md` đều không nói một hành vi, mà blueprint vẫn để `Cần xác nhận`, mã đã chọn một hành vi thì đó là lệch nguyên tắc VI. Ghi `Không đủ căn cứ`, không bịa câu đúng.

`traceability.md` cột Đủ / Một phần là đối chiếu thiết kế với yêu cầu, viết trước mã. Cột đó không phải kết quả review mã. Không lấy chữ «Đủ» làm chỗ code đã làm.

## Không được dùng làm lời spec

- `context/yeu-cau-chuc-nang-moi.md` là yêu cầu thô, cố ý mơ hồ.
- `context/boi-canh-chung/` mô tả MedBook đầu Day 1, chưa có danh sách chờ. Dùng `05-api.md` và `02-quy-tac-nghiep-vu.md` chỉ để biết hợp đồng cũ phải giữ. Mã `HT-GAP` là lỗ hoặc tài liệu lệch, không phải luật. Test khóa một HT-GAP thành kết quả bắt buộc là oracle sai.
- Giả định trong `business-problem.md` không phải kết quả chấp nhận.
- Sáu mã BR trong `08-khoang-trong.md` không dùng.
- `clarification-log.md` đã Answered. Không mở lại. Một câu trả lời chưa được chép vào tiêu chí, vào WL-BR, vào Người quyết hoặc vào `api.md` thì không phải luật mới.
- `requirement-review.md`: một finding «chấp nhận sửa» mà không xuất hiện lại ở tiêu chí, ở Người quyết, ở mục 3 security review, hoặc ở `api.md` thì ghi là spec còn lệch nội bộ. Không chọn hộ câu nào để buộc mã.
- `03-plan/tasks/**` (development-context, coding-log, unit-test-report, review-report, handoff), `04-quality/**`, và `doc/presentation/**` là lời của agent đã làm. Được dùng sau khi đã có phán quyết, chỉ để ghi một dòng nếu báo cáo cũ khẳng định điều bạn không thấy trong mã. Không được đổi phán quyết vì các file đó.
- Bình luận trong mã và tên test không phải spec.

## Phạm vi

Trong phạm vi: US-01 … US-11, mọi WL-BR có ít nhất một vế thuộc các story đó, bảy route trong `api.md`, bảng và chỉ mục trong blueprint, vùng xem bệnh nhân và nhân viên, lời gọi kích hoạt sau hủy trên view, nguyên tắc I–VIII, và việc HT-API-01 … HT-API-16 giữ request, response, mã lỗi.

Ngoài phạm vi bản này: US-12, US-13, US-14, US-15, US-16. Không có task hiện thực và không có hợp đồng mới. Thiếu chúng không phải lệch. Mã hoặc test làm thêm việc của các story đó, trừ cửa 403 đã có ở AC-04.9, là lệch phạm vi.

Một quy tắc có vế trong phạm vi và vế ngoài phạm vi thì chấm từng vế. Không bỏ cả mã vì một vế thuộc US-12 … US-16.

- WL-BR-21: bệnh nhân tự trả lời, và người khác nhận không đủ quyền, nằm trong phạm vi. Vế nhân viên trả lời thay là US-12.
- WL-BR-27: chọn người và gửi đề xuất sau hủy nằm trong phạm vi, theo cửa của phương án 2. Vế trả lời thay là US-12.
- WL-BR-29: cả quy tắc là US-13, US-14, US-15.
- WL-BR-38: đề xuất còn hạn, hạn không tính lại, bệnh nhân vẫn thấy và vẫn trả lời được, nhân viên thấy tin chưa tới, nằm trong phạm vi theo SR14. Vế «gửi lại được» là US-16.

## Lời thắng đã biết — chấm theo file, đừng chấm theo Then gốc

Danh sách này chỉ để bạn biết chỗ phải mở. Câu thắng là câu trong file, không phải câu tóm tắt ở prompt này. Prompt và file khác nhau thì file thắng.

- Phương án 2. `waitlistService` trong cùng tiến trình, không gọi `appointmentService`. Thân `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot` giữ nguyên. Kích hoạt là `POST /api/waitlist/activations` do `public/js/views/patient.js` và `public/js/views/staff.js` gọi sau khi hủy thành công. Hủy gọi thẳng HT-API-16 mà không có lời gọi thứ hai thì không có đề xuất. Đó là phần SR07 đã chấp nhận, không phải lỗi bỏ kích hoạt trong service hủy.
- Nếu mã nhét chọn người vào thân `cancelAppointment` để «khớp WL-BR-01 chữ», đó là lệch phương án 2 và lệch nguyên tắc III, dù Then gốc của AC-10 đọc như thể hủy một phát là xong.
- `task-plan.md` mục Ngoài task: không có task sửa `bookAppointment`, `listAvailable`, HT-API-07, HT-API-08, HT-API-09, HT-API-12. Vế «suất đang mời không hiện giờ trống và không đặt được» của AC-10.1, cả AC-10.17, vế cùng nghĩa của AC-11.3, và vế tương ứng của WL-BR-28 là đánh đổi đã chốt. Hành vi thắng: các hợp đồng đó giữ nguyên. Test phải khóa đánh đổi này. Test đòi slot đang có đề xuất biến khỏi giờ trống, hoặc đòi HT-API-12 trả lỗi vì còn đề xuất, là oracle sai.
- Người quyết câu 1: AC-10.16 không xét người kế. Suất đã có một lịch đang hoạt động thì lượt chọn dừng. Không đề xuất, không lịch mới, lịch đang có giữ nguyên. Không tin `no_candidate`, không tin `exhausted`, không kind mới.
- Người quyết câu 2: chạm đúng một đầu không tính trùng giờ và không tính chồng slot. Suất 08:00–08:30 và suất 08:30–09:00 của cùng bác sĩ không chồng. Lịch kết thúc đúng giờ bắt đầu của suất thì người đó không bị bỏ vì trùng giờ. Áp AC-10.11, AC-10.14, WL-BR-03, WL-BR-33.
- Người quyết câu 3: ngày trong quá khứ và đã qua giờ bắt đầu dùng kind `past_start` và câu «suất không được mời vì đã qua giờ bắt đầu». Không dùng câu dưới 30 phút. Không dùng hai câu của US-11. Không tạo đề xuất. Slot vẫn `available`.
- Người quyết câu 4: đề xuất `closed` không hiện là từ chối. Đủ sáu câu `closedReason` đã liệt kê. Không thêm kind tin. Thu hồi của US-15 không có trạng thái.
- Người quyết câu 5 và SR14: không có request ghi `not_delivered`. Tin do route tạo là `recorded`. AC-03.2 dựng bằng bản ghi đã cài `not_delivered`. Không có hợp đồng gửi lại.
- Người quyết câu 6 và SR01: không mở đề xuất `open` thứ hai trên một slot. Hai lời chấp nhận cùng một đề xuất `open`: lời ghi nhận trước thành `accepted` và có lịch, lời sau 409 «Đề xuất đã kết thúc». Một lời chấp nhận đua với một lần đặt thường HT-API-12 trên slot còn `available`: nếu đặt thường ghi lịch trước thì chấp nhận rollback, đề xuất `open` thành `closed` với `not_valid`, 409 «Suất đã có người nhận», không mời người kế; nếu chấp nhận ghi lịch trước thì HT-API-12 giữ 409 của đường đặt cũ. Given «hai đề xuất open đã mở sẵn» trên AC-04.5 không dựng được. Test gỡ chỉ mục để tạo hai đề xuất open không chứng minh AC-04.5.
- SR04: `update … where status = 'open'` không trả dòng thì không đề xuất kế, không lịch, không tin của lượt đó. Chấp nhận khi đã `expired`: 409 «Đã hết hạn». Chấp nhận khi đã `accepted`, `declined` hoặc `closed`, và từ chối khi không còn `open`: 409 «Đề xuất đã kết thúc». Đúng bằng `expiresAt` vẫn là trong hạn (AC-04.2).
- SR07: `patient.js` và `staff.js` gọi lại activation đúng một lần khi lời gọi kích hoạt lỗi. Lần gọi lại cũng lỗi thì giữ toast lỗi, rồi `medbook:reload`. Không vòng lặp. Không sửa HT-API-16. Không việc nền.
- `api.md` route respond: `choice` chỉ «chấp nhận» hoặc «từ chối». Nhân viên gọi route này thì 403, không trả lời thay.

Giờ của hạn và của suất là giờ Việt Nam (UTC+7). `expiresAt` và `recordedAt` trong JSON là ISO 8601 có đuôi `+07:00`. Đúng tại `expiresAt` còn trong hạn. Qua thời điểm đó là quá hạn. Không có việc đếm giờ nền.

## Mã phải đọc

- `src/services/waitlistService.js`
- `src/repositories/waitlistRepository.js`
- `src/routes/waitlist.routes.js`
- `src/db/migrate.js` — phần bảng và chỉ mục waitlist
- `src/db/seed.js` — không được có câu ghi vào ba bảng mới
- `server.js` — chỗ gắn router, và handler lỗi không bị sửa thành lộ câu PostgreSQL cho route mới
- `public/js/views/patient.js`, `public/js/views/staff.js`, `public/js/main.js`, `public/index.html` — vùng xem và lời gọi sau hủy
- Thân `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot` — chỉ để xem chúng còn giữ hợp đồng cũ hay đã bị waitlist sửa
- `package.json` — dependency runtime chỉ `express` và `pg`. `@playwright/test` và `eslint` ở devDependency là công cụ của quy trình, không tính là vi phạm nguyên tắc II khi `src/` không import chúng

Đối chiếu hợp đồng cũ với `context/boi-canh-chung/05-api.md` và phần 1 của `business-rules.md`. Đừng lấy git log làm spec.

## Test phải đọc

- `tests/waitlist-*.test.js` và helper `tests/waitlist-http.js` nếu test dùng nó
- `tests/api.test.js` — bộ 14 test cũ phải còn bảo vệ HT-API, không bị sửa để nuốt một đổi hợp đồng
- `e2e/waitlist.spec.js`

Một test chỉ được tính là chứng minh khi đủ bốn điều:

- Given dựng đúng tình huống của lời thắng, không tắt chỉ mục, không viết thẳng trạng thái mà route đáng lẽ phải từ chối, trừ AC-03.2 vì SR14 cho phép cài sẵn `not_delivered`.
- Assertion khóa kết quả nhìn được: mã HTTP, câu `error` tiếng Việt, field trong `data`, dòng còn lại mà một GET sau đó đọc được, hoặc câu người dùng thấy trên màn.
- Kết quả kỳ vọng trùng lời thắng. Khóa Then gốc đã bị quyết định đổi là oracle sai.
- Nếu xóa hoặc làm ngược đúng hành vi đó trong mã, test này đỏ. Bình luận `AC-xx` mà không có assertion tương ứng không tính.

E2E chỉ chứng minh Then nhìn thấy trên màn: dòng chờ, tên đích, mức, đề xuất, hạn, câu thông báo, nút. Ràng buộc dữ liệu, hai thao tác cùng lúc, và giá trị giao diện không tạo được phải nằm ở `tests/`. Ca e2e cho US-12 … US-16 là lệch phạm vi. Ca e2e khóa một Then đã bị quyết định đổi là oracle sai.

Nguyên tắc VIII: mỗi tiêu chí Must cần ít nhất một ca. Chỗ spec bắt chỉ mục duy nhất hoặc hai request cùng lúc (AC-01.5 hai ghi cùng đích, AC-04.5 theo cửa câu 6, một slot một lịch đang hoạt động) thì thiếu ca đồng thời là «Không chứng minh», dù mã đọc có vẻ khóa đúng.

Test khóa chi tiết cài đặt (hàm private bị gọi, thứ tự mock, tên biến) mà không khóa Then thì không chứng minh. Nếu đồng thời khóa sai Then, phán test là oracle sai.

## Cách chấm từng dòng

Phán mã, một trong năm:

- **Khớp** — mã làm đúng lời thắng.
- **Lệch** — mã làm khác lời thắng, kể cả khi mã khớp Then gốc nhưng lời thắng đã đổi.
- **Đánh đổi đã chốt** — Then gốc nói A, quyết định đã ký nói B, mã làm B.
- **Ngoài phạm vi** — story hoặc vế không thuộc bản này, và mã không làm việc đó.
- **Không đủ căn cứ** — spec còn `Cần xác nhận` và chưa có lời ký. Không được ghi Khớp.

Phán test, một trong năm:

- **Chứng minh**
- **Không chứng minh** — không có ca, hoặc ca không đỏ nếu hành vi gãy
- **Oracle sai** — ca khóa nhầm Then, khóa HT-GAP, khóa `Cần xác nhận`, hoặc dựng Given mà thiết kế đã cấm
- **Không có test**
- **Ngoài phạm vi**

Khớp và Lệch và Đánh đổi đã chốt và Oracle sai đều cần `file:dòng` hoặc tên ca. Không có trích dẫn thì hạ xuống Không đủ căn cứ. Trích đúng đoạn Then hoặc câu quyết định, không diễn lại bằng lời của mã.

Mỗi lệch ghi thêm mức:

- **Critical** — gãy Then đường chính của một AC Must chưa bị đánh đổi; phá HT-BR hoặc nguyên tắc I trên endpoint cũ; hai lịch đang hoạt động trên một slot; kiểm chủ nằm ở route hoặc ở header thay vì `waitlistService`; SQL nối chuỗi giá trị người dùng; lộ câu PostgreSQL hoặc số điện thoại hoặc mật khẩu trên route mới.
- **Major** — gãy nhánh ngoại lệ Must; sai mã HTTP hoặc sai câu lỗi đã chốt; thiếu test đường chính Must; test oracle sai trên đường chính; phá nguyên tắc III hoặc V ở chỗ spec bắt giao dịch, khóa dòng, update có điều kiện, hoặc chỉ mục.
- **Minor** — câu trên màn lệch từng chữ nhưng cùng nghĩa với câu đã chốt; test khóa thêm chi tiết cài đặt trong khi Then vẫn được khóa đúng; field thừa không bị spec cấm và không lộ dữ liệu cấm.

## Nguyên tắc I–VIII, chấm riêng

Một dòng một nguyên tắc, Đạt hoặc Lệch, kèm file:dòng.

- I — HT-API-01 … HT-API-16 giữ request, response, mã lỗi. Route mới là route thêm.
- II — `src/` không thêm thư viện runtime. Không tiến trình mới, không cron, không hàng đợi.
- III — route không SQL và không luật nghiệp vụ. Service không đọc `req` / `res`. Repository chỉ SQL tham số hóa. `waitlistService` không gọi service khác.
- IV — mọi SQL waitlist dùng `$1, $2, …`. Không ORM.
- V — đổi `slots.status` trong giao dịch, khóa dòng trước khi ghi. Chuyển trạng thái đề xuất bằng update có điều kiện. Bốn chỉ mục duy nhất một phần trong blueprint còn trong `migrate.js`.
- VI — không có quy tắc trong mã mà không có mã WL-BR, AC, hoặc câu Người quyết. Chỗ spec còn `Cần xác nhận` mà mã đã chọn một phía thì ghi ra.
- VII — nếu nhật ký cũ nói «cần đổi spec» mà spec chưa đổi và mã đã đổi theo ý nhật ký, đó là lệch. Nhật ký không phải nguồn; chỉ dùng để phát hiện kiểu lệch này.
- VIII — bảng phủ ở phần kết quả là bằng chứng của nguyên tắc này.

## Chạy test

Được chạy, không bắt buộc để ra phán quyết tĩnh.

- `npm test` — script là `node --test --test-concurrency=1 tests/*.test.js`
- `npm run test:e2e` khi cần nhìn ca trình duyệt
- Cùng `DATABASE_URL` đang dành cho bài tập. Không trỏ cơ sở khác. Không sửa test cho xanh. Không xóa ca.

Ghi lệnh, số pass, số fail. Một ca đỏ chỉ thành lệch spec sau khi bạn đối chiếu assertion với lời thắng. Không chạy được vì thiếu cơ sở dữ liệu thì ghi «chưa chạy» và vẫn nộp báo cáo tĩnh.

## Output

Viết đúng một file:

`doc/presentation/after-day3/waitlist-conformance-audit.md`

Dòng đầu: `Trạng thái: Nháp`

Cấu trúc:

1. **Kết luận.** Một đoạn. Chọn một trong ba: mã và test theo lời thắng; mã theo lời thắng nhưng test chưa chứng minh; có lệch. Nêu số dòng Critical và Major. Không dùng chữ «sẵn sàng phát hành».
2. **Thứ tự nguồn đã áp.** Liệt kê file đã đọc. Nếu bạn loại một câu Then gốc, ghi mã AC và file thắng.
3. **Bảng AC.** Mọi AC của US-01 … US-11, một dòng một AC. Cột: ID, lời thắng (file), hành vi quan sát được, chỗ mã, test, phán mã, phán test. US-12 … US-16 mỗi story một dòng Ngoài phạm vi, trừ khi mã hoặc test đã làm việc của story đó — khi đó tách từng AC thành Lệch phạm vi.
4. **Bảng WL-BR.** WL-BR-01 … WL-BR-39, một dòng một mã, cùng các cột. Vế trong phạm vi và vế ngoài phạm vi thì hai dòng.
5. **Hợp đồng `api.md`.** Từng route: method, path, mã HTTP và câu lỗi lệch nếu có, field bắt buộc bị thiếu hoặc thừa có hại.
6. **Nguyên tắc I–VIII.**
7. **HT-BR và HT-API cũ.** Chỉ những mã waitlist đụng tới. Mỗi lệch có file:dòng.
8. **Test không có chủ.** Ca không trỏ được về một AC, một WL-BR, hoặc một đánh đổi đã ký.
9. **Việc mã làm thêm.** Hành vi không có trong lời thắng.
10. **Findings.** Mỗi lệch một mục: ID spec, mức, phán mã, phán test, trích lời thắng, `file:dòng`, tên ca, điều kiện để hết lệch. Không viết diff sửa.
11. **Chưa kiểm được.** Lệnh test không chạy, hoặc đoạn mã bạn không đọc, và vì sao.

Không có câu «nhìn chung là ổn» ở một dòng chưa có trích dẫn. Không sửa file nào khác file báo cáo này.
