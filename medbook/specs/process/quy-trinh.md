# Quy trình chuẩn khi dùng AI để xây một chức năng

Chuẩn này dùng cho mọi agent và mọi chức năng. Một agent không được đổi thứ tự bước, gộp bước, hay bỏ cửa kiểm vì "đã hiểu bài".

Nội dung của một chức năng (tên, yêu cầu, luật, phương án) không nằm trong chuẩn. Nó nằm ở thẻ feature. Nội dung của một dự án (hiện trạng, ràng buộc bất biến, chỗ đặt file) nằm ở hồ sơ dự án. Phụ lục cuối file chỉ là hồ sơ của repo này.

Buổi học sau đắp thêm **pha** hoặc **bước** vào đúng khuôn ở mục 2. Không sửa bước đã có để nhét việc của một feature.

| Pha | Việc | Trạng thái trong chuẩn |
| --- | --- | --- |
| A | Yêu cầu | Đang dùng |
| B | Thiết kế | Đang dùng |
| C | Hiện thực | Đang dùng |
| D | Kiểm thử | Đang dùng |
| E | Đối chiếu sau khi chạy và governance | Chưa mở |

---

## 1. Ba hồ sơ, không trộn

| Hồ sơ | Chứa | Agent được làm gì |
| --- | --- | --- |
| **Chuẩn** (file này, mục 1–10) | Bước, prompt, cửa kiểm, tên file output | Tuân theo. Không sửa giữa chừng một feature |
| **Dự án** (phụ lục, hoặc file dự án trỏ tới) | Đường dẫn hiện trạng, ràng buộc bất biến, gốc thư mục feature, gốc thư mục nộp | Đọc để điền chỗ trống. Không chép ràng buộc vào prompt như thể đó là luật của riêng feature |
| **Feature** | Tên, yêu cầu thô, thư mục output, quyết định người đã chốt | Tạo khi bắt đầu chức năng. Mỗi bước chỉ đọc phần đã `Đã chốt` |

Trước bước đầu, feature phải có thẻ:

```text
slug: <ten-ngan>
ten: <tên chức năng>
yeu-cau-tho: <đường dẫn yêu cầu thô>
thu-muc: specs/features/<slug>/
```

Chưa có thẻ thì agent dừng và hỏi, không tự đặt phạm vi.

Cây thư mục của mọi feature:

```text
specs/features/<slug>/
  brief.md
  01-requirements/
  02-design/
  03-plan/
  04-quality/
  05-retrospective/
```

`05-retrospective/` để trống cho đến khi pha E được mở. Mã nguồn và test nằm ở cây mã của dự án, không nằm trong `specs/`. Bản nộp, nếu dự án có chỗ nộp riêng, chỉ viết ở bước nộp của pha. File làm việc không ghi vào thư mục nộp.

---

## 2. Khuôn một bước

Mọi bước, kể cả bước đắp sau này, có đủ bảy mục.

| Mục | Nghĩa |
| --- | --- |
| **ID** | Mã ổn định (`A1`, `B3`). Bỏ bước thì ghi `[BỎ]`, không dùng lại mã |
| **Chạy khi** | Bước trước đã `Đã chốt`, và cửa của bước đó đã qua |
| **Vai** | Việc của agent trong đúng bước này |
| **Đính kèm** | Đúng các hồ sơ cần. Không đính cả repo |
| **Prompt** | Một prompt một bước. Chỗ `{...}` lấy từ thẻ feature và hồ sơ dự án |
| **Output** | File của chính bước đó. Ghi đè file này được. Không sửa file đã chốt của bước trước |
| **Verify** | Người tick. Chưa tick thì chưa đổi trạng thái, chưa sang bước sau |

Cách chạy, với bất kỳ agent nào:

1. Một lượt làm việc cho một bước.
2. Điền chỗ trống trong prompt rồi dán. Đính đúng file.
3. Agent viết output và dừng. Không tự sang bước kế.
4. Người tick verify. Muốn sửa thì bảo sửa đúng file đó.
5. Người đổi dòng đầu file thành `Đã chốt`. Agent không tự ghi `Đã chốt`.

Dòng đầu mọi file output khi mới sinh:

```text
Trạng thái: Nháp
```

Chỗ chưa đủ căn cứ ghi đúng cụm `Cần xác nhận`. Cụm đó không được đổi thành quy tắc, tiêu chí chấp nhận, hay quyết định kiến trúc ở các bước sau.

### Điều cấm chung

Mọi prompt phải mang đoạn này, nguyên ý:

```text
Chỉ làm bước được giao. Không làm việc của bước sau. Không sửa file đã Đã chốt.
Không bịa quy tắc, số đo, vai trò, kênh liên lạc, hay thành phần mới khi nguồn chưa ghi.
Chỗ nguồn không đủ, ghi Cần xác nhận.
Chỗ một tài liệu mô tả hệ thống khác hiện trạng đã được chỉ định, ghi là lệch, không ghi thành năng lực đang có.
Không đổi hợp đồng đang chạy nếu ràng buộc dự án cấm.
```

---

## 3. Prompt gốc

Các bước bên dưới chỉ thêm phần việc của bước. Phần đầu prompt luôn là:

```text
Bạn là {vai}.
Đây là bước {id} trong quy trình chuẩn xây một chức năng. Chỉ làm bước này.

Đọc ràng buộc dự án: {constitution}
Đọc hiện trạng: {baseline}
Đọc yêu cầu thô của chức năng: {raw_request}
Đọc các artifact đã Đã chốt của chức năng: {locked}

Chỉ làm bước được giao. Không làm việc của bước sau. Không sửa file đã Đã chốt.
Không bịa quy tắc, số đo, vai trò, kênh liên lạc, hay thành phần mới khi nguồn chưa ghi.
Chỗ nguồn không đủ, ghi Cần xác nhận.
Chỗ một tài liệu mô tả hệ thống khác hiện trạng đã được chỉ định, ghi là lệch, không ghi thành năng lực đang có.
Không đổi hợp đồng đang chạy nếu ràng buộc dự án cấm.

Viết {output}
Dòng đầu tiên của file: Trạng thái: Nháp
```

`{constitution}` và `{baseline}` lấy từ hồ sơ dự án. `{raw_request}` và thư mục lấy từ thẻ feature. `{locked}` là các file của feature có dòng `Đã chốt`, đúng loại bước đó yêu cầu.

---

## 4. Pha A — Yêu cầu

Chưa viết giải pháp kỹ thuật. Xong pha A khi `prioritized-backlog.md` đã `Đã chốt` và không còn finding mức cao chưa có quyết định của người.

### A1 — Bối cảnh nghiệp vụ

| | |
| --- | --- |
| **Chạy khi** | Đã có thẻ feature. Chưa có file yêu cầu |
| **Vai** | Người phân tích nghiệp vụ. Chưa đề xuất giải pháp |
| **Đính kèm** | `{constitution}`, `{baseline}`, `{raw_request}` |
| **Output** | `{requirements}/business-problem.md`, `{requirements}/business-rules.md` |

**Thêm vào prompt**

```text
Xây bối cảnh nghiệp vụ của chức năng {feature_name}. Không viết user story. Không đề xuất kiến trúc, API, hay cấu trúc dữ liệu mới.

business-problem.md gồm: vấn đề, pain point theo từng bên bị ảnh hưởng, mục tiêu, stakeholder, giá trị kỳ vọng, trong phạm vi, ngoài phạm vi, ràng buộc (trích từ ràng buộc dự án những điều chức năng này phải giữ), tiêu chí thành công, giả định và thông tin còn thiếu. Mỗi chỗ thiếu kết thúc bằng Cần xác nhận.

business-rules.md có hai phần. Phần một: quy tắc hệ thống đang thực thi mà chức năng này không được phá, mỗi quy tắc một mã đã có trong hiện trạng. Phần hai: quy tắc mới của chức năng, để trống và ghi là chưa có, chờ nhật ký làm rõ.
```

**Verify**

- [ ] Vấn đề bám yêu cầu thô và hiện trạng. Năng lực nào tài liệu khác nói có nhưng hiện trạng không có thì nằm ở mục lệch, kèm `Cần xác nhận`.
- [ ] Stakeholder nằm trong các bên hiện trạng đã có, hoặc được đánh dấu `Cần xác nhận`.
- [ ] Phần quy tắc mới đang trống. Không có số đo hay thứ tự ưu tiên do agent đặt.
- [ ] Trong phạm vi và ngoài phạm vi tôn trọng ràng buộc dự án.

### A2 — Nhật ký làm rõ

| | |
| --- | --- |
| **Chạy khi** | A1 đã chốt |
| **Vai** | Người phân tích nghiệp vụ. Chỉ hỏi |
| **Đính kèm** | Hồ sơ A1 đã chốt, `{baseline}`, `{raw_request}` |
| **Output** | `{requirements}/clarification-log.md` |

**Thêm vào prompt**

```text
Lập nhật ký thông tin còn thiếu trước khi có user story. Không đề xuất giải pháp. Không viết user story. Không điền câu trả lời. Không biến giả định thành quy tắc.

Mỗi dòng: ID Q01…, thông tin còn thiếu, câu hỏi, vì sao trả lời thì mới viết tiếp được, ai nên trả lời, bước nào bị chặn nếu bỏ trống, Status = Open, Câu trả lời để trống.

Phải hỏi những chỗ yêu cầu thô dùng từ chưa đo được, chỗ chưa chỉ ai được làm, chỗ chưa chỉ điều gì xảy ra khi từ chối, khi quá hạn, khi trùng, khi dữ liệu không hợp lệ. Thêm một mục riêng cho mọi lệch giữa tài liệu mô tả và hiện trạng. Lệch giữ trạng thái Cần xác nhận.
```

**Verify**

- [ ] Không dòng nào đã có câu trả lời do agent điền.
- [ ] Mỗi câu có lý do và người nên trả lời.
- [ ] Các lệch hiện trạng nằm ở mục lệch, không nằm trong cột câu trả lời.
- [ ] Người điền cột câu trả lời. Đổi Status thành `Answered` hoặc giữ `Open`. Agent không làm hộ việc điền.

### A3 — User story

| | |
| --- | --- |
| **Chạy khi** | A2 đã chốt và người đã điền những câu muốn chốt |
| **Vai** | Người phân tích nghiệp vụ |
| **Đính kèm** | Hồ sơ yêu cầu đã chốt |
| **Output** | `{requirements}/user-stories.md` |

**Thêm vào prompt**

```text
Viết user story cho {feature_name}. Mỗi story một mục tiêu, theo mẫu: Là [actor], tôi muốn [khả năng], để [giá trị].

Actor lấy từ hiện trạng hoặc từ dòng clarification Status = Answered. Story phụ thuộc câu Status = Open phải ghi mã câu đó vào cột còn mở, và không mô tả hành vi như thể câu đó đã chốt.

Không đưa giải pháp kỹ thuật vào story. Không thêm quy tắc ngoài business-rules.md và các dòng Answered.

Nhóm theo actor. Đánh dấu story cần cho một bản dùng được đầu tiên.

Bảng: ID, Actor, User Story, Giá trị, Câu còn mở, Thuộc bản đầu đề xuất (có/không).
```

**Verify**

- [ ] Mỗi story có actor, việc, và giá trị. Không story nào là một thiết kế kỹ thuật.
- [ ] Không story nào thực thi một câu còn `Open` như thể đã chốt.

### A4 — Tiêu chí chấp nhận

| | |
| --- | --- |
| **Chạy khi** | A3 đã chốt |
| **Vai** | Người phân tích nghiệp vụ |
| **Đính kèm** | `user-stories.md`, `business-rules.md`, `clarification-log.md` đã chốt |
| **Output** | `{requirements}/acceptance-criteria.md` |

**Thêm vào prompt**

```text
Chỉ viết tiêu chí cho các user story người đã chỉ định. Bỏ qua story khác.

Mỗi tiêu chí là Given / When / Then quan sát được. Với mỗi story: ít nhất một đường chính, một đường khác, một ngoại lệ. Trong cả bộ, phải có tiêu chí cho các tình huống mà nhật ký đã chốt: từ chối, không phản hồi, điều kiện không còn đúng, dữ liệu không hợp lệ. Story nào không gặp tình huống đó thì không bịa thêm.

Chỉ dùng quy tắc đã chốt và dòng Status = Answered. Chỗ còn Open: Then ghi chưa thể chốt, cột căn cứ ghi mã câu hỏi.

Bảng theo story: AC ID, Loại, Given, When, Then, Căn cứ.
```

**Verify**

- [ ] Chỉ bao gồm các story đã chọn. Mỗi story có đường chính, đường khác, ngoại lệ.
- [ ] Then mô tả kết quả quan sát được.
- [ ] Không có số đo hay quy tắc nào ngoài file luật và nhật ký đã chốt.
- [ ] Tiêu chí còn phụ thuộc câu `Open` được đánh dấu, không có Then giả.

### A5 — Review yêu cầu

| | |
| --- | --- |
| **Chạy khi** | A4 đã chốt |
| **Vai** | Người review. Lượt này không sửa yêu cầu |
| **Đính kèm** | Toàn bộ `{requirements}` đã chốt, `{baseline}`, `{constitution}` |
| **Output** | `{requirements}/requirement-review.md` |

**Thêm vào prompt**

```text
Review bộ yêu cầu đã chốt. Không sửa các file đó. Không tự sửa quy tắc.

Bảng: ID RV01…, Loại (Thiếu / Mơ hồ / Mâu thuẫn / Giả định / Không khớp hiện trạng hoặc ràng buộc), Mô tả, Mức (Cao / Vừa / Thấp), Việc người cần quyết, Căn cứ.

Soát: story trùng, tiêu chí không kiểm được, tiêu chí trái luật đã chốt, story phụ thuộc câu còn Open, yêu cầu đòi năng lực hiện trạng không có, yêu cầu phi chức năng còn thiếu (quyền sở hữu, đồng thời, dữ liệu nhạy cảm), rủi ro đối xử không công bằng nếu chức năng có chọn người.
```

**Verify**

- [ ] Không file yêu cầu nào bị sửa trong lượt này.
- [ ] Mỗi finding mức Cao nói người cần quyết gì, không tự quyết.
- [ ] Người đánh dấu từng finding `Chấp nhận sửa` hoặc `Giữ nguyên`. Finding được chấp nhận thì một lượt sau sửa đúng file nguồn rồi chốt lại file đó. Còn finding Cao chưa có dấu thì không sang A6.

### A6 — Ưu tiên

| | |
| --- | --- |
| **Chạy khi** | A5 đã chốt và không còn finding Cao chưa có quyết định |
| **Vai** | Người phân tích nghiệp vụ. Chỉ đề xuất mức |
| **Đính kèm** | Hồ sơ yêu cầu đã chốt |
| **Output** | `{requirements}/prioritized-backlog.md` |

**Thêm vào prompt**

```text
Đề xuất mức ưu tiên cho từng user story theo Must, Should, Could, Won't (bản này).

Với mỗi story: mức agent đề xuất, lý do (giá trị, phụ thuộc story khác, rủi ro nếu không làm, tái sử dụng được gì từ hệ thống đang chạy), độ phức tạp ước lượng Thấp/Vừa/Cao, chỗ người nên xem lại.

Không quyết định hộ. Cột "Người quyết" để trống.
Story đã có tiêu chí chấp nhận không được đề xuất Won't.
```

**Verify**

- [ ] Người điền cột quyết định. Khác mức agent đề xuất thì ghi một câu lý do trên cùng dòng.
- [ ] Must làm được trong một vòng. Story Must còn phụ thuộc câu `Open` thì câu đó được ghi là rủi ro người chấp nhận, hoặc story không ở Must.
- [ ] Chốt file sau khi cột người quyết đã đủ.

---

## 5. Pha B — Thiết kế

Chỉ thiết kế các story người xếp Must, trừ khi người yêu cầu xét thêm. Xong pha B khi `traceability.md` đã `Đã chốt` và không còn mục "chưa có thiết kế" mà chưa có quyết định.

### B1 — Phân tích tác động

| | |
| --- | --- |
| **Chạy khi** | A6 đã chốt |
| **Vai** | Người thiết kế. Chưa chọn giải pháp |
| **Đính kèm** | `{constitution}`, `{baseline}`, hồ sơ yêu cầu đã chốt, tài liệu kiến trúc và dữ liệu đang có mà hồ sơ dự án chỉ |
| **Output** | `{design}/impact-analysis.md` |

**Thêm vào prompt**

```text
Trước khi phân tích, viết ngắn phần ngữ cảnh đã chọn: story và tiêu chí Must, quy tắc liên quan, thành phần và hợp đồng đang có sẽ đụng, ràng buộc liên quan, câu còn Open. Bỏ phần còn lại của tài liệu.

Phân tích tác động của các story Must lên hệ thống đang chạy. Không đề xuất phương án. Không thiết kế lại hệ thống. Không tạo yêu cầu hoặc quy tắc mới.

Mỗi dòng: story hoặc tiêu chí, thành phần đang có, loại (Dùng lại / Mở rộng / Thêm mới), hợp đồng hoặc dữ liệu, mức (Cao / Vừa / Thấp), lý do.
Phải xét mọi luồng đang chạy mà story Must đụng tới, và mọi ràng buộc dự án về hợp đồng, dữ liệu, và đồng thời.
```

**Verify**

- [ ] Có mục ngữ cảnh đã chọn, không phải bản sao cả hiện trạng.
- [ ] File chưa có phương án để chọn.
- [ ] Mọi dòng Thêm mới hoặc Mở rộng trỏ được về một story Must hoặc một tiêu chí.
- [ ] Không có đề xuất đổi hợp đồng đang chạy nếu ràng buộc dự án cấm việc đó.

### B2 — Các phương án

| | |
| --- | --- |
| **Chạy khi** | B1 đã chốt |
| **Vai** | Người thiết kế. Chưa chọn phương án |
| **Đính kèm** | `impact-analysis.md` đã chốt, hồ sơ yêu cầu đã chốt |
| **Output** | `{design}/alternatives.md` |

**Thêm vào prompt**

```text
Đề xuất đúng 3 phương án khác nhau về nơi đặt trách nhiệm, không chỉ khác chi tiết cài đặt.

Ba hướng, theo thứ tự: tái sử dụng tối đa thành phần đang có; thêm thành phần mới nhưng vẫn trong biên hệ thống hiện tại; tách thành phần ra ngoài biên đó. Nếu ràng buộc dự án loại một hướng, vẫn trình bày hướng đó và ghi điều bị cấm, không giấu và không chọn hộ.

Mỗi phương án: ý tưởng, phần dùng lại, phần mở rộng hoặc thêm mới, cách nối vào luồng đang chạy, thay đổi hợp đồng hoặc dữ liệu, story và tiêu chí nó đáp ứng, ưu điểm, hạn chế, rủi ro, giả định ghi Cần xác nhận nếu có.

Không chọn phương án thắng. Không thêm yêu cầu.
```

**Verify**

- [ ] Ba phương án khác nhau về chỗ đặt trách nhiệm.
- [ ] Phương án bị ràng buộc cấm vẫn có mặt và có ghi điều cấm.
- [ ] File không tuyên bố phương án thắng.
- [ ] Mỗi phương án gắn được ít nhất một tiêu chí của story Must.

### B3 — Chấm và phản biện

| | |
| --- | --- |
| **Chạy khi** | B2 đã chốt |
| **Vai** | Lượt 1: người thiết kế đánh giá. Lượt 2: người review độc lập |
| **Đính kèm** | `impact-analysis.md`, `alternatives.md`, hồ sơ yêu cầu đã chốt, `{constitution}` |
| **Output** | `{design}/decision.md` |

**Thêm vào prompt, lượt 1**

```text
So sánh 3 phương án. Chọn tiêu chí chấm có nghĩa với ràng buộc dự án và với quy mô bản này. Bỏ tiêu chí không áp được. Nên xét: đáp ứng story Must, mức đụng hệ thống đang chạy, giữ hợp đồng, nhất quán dữ liệu khi có thao tác đồng thời, quyền sở hữu, độ phức tạp, khả năng quay lại khi sai.

Ma trận tiêu chí × phương án, thang 1–5, có trọng số, có tổng. Khuyến nghị một phương án. Nêu giả định nào đổi thì phương án khác hợp hơn. Không ghi đây là quyết định cuối. Cột "Người chọn" để trống.
```

**Thêm vào prompt, lượt 2** (sau khi lượt 1 đã ghi file, chưa chốt)

```text
Đóng vai người review độc lập. Đọc decision.md và alternatives.md. Phản biện khuyến nghị: giả định nào yếu, rủi ro nào bị bỏ, trường hợp nào phương án khác hợp hơn. Thêm mục "Phản biện" vào cuối decision.md. Không sửa điểm trong ma trận. Không đổi khuyến nghị của lượt 1.
```

**Verify**

- [ ] Ma trận có trọng số. Phương án nào phá ràng buộc dự án không được điểm cao ở mục đó.
- [ ] Mục phản biện không sửa khuyến nghị của lượt 1.
- [ ] Người ghi: phương án chọn, lý do, đánh đổi chấp nhận, rủi ro còn lại. Được chọn khác khuyến nghị.
- [ ] Chốt chỉ khi bốn dòng quyết định của người đã có trong file.

### B4 — Blueprint và hợp đồng mới

| | |
| --- | --- |
| **Chạy khi** | B3 đã chốt và có phương án người chọn |
| **Vai** | Người thiết kế, chi tiết hóa đúng phương án đã chọn |
| **Đính kèm** | `decision.md` đã chốt, hồ sơ yêu cầu đã chốt, `{baseline}` khi cần đối chiếu một thành phần |
| **Output** | `{design}/blueprint.md`, `{design}/api.md` |

**Thêm vào prompt**

```text
Chi tiết hóa đúng phương án trong mục "Người chọn" của decision.md. Không mở lại phương án khác. Không thêm yêu cầu hoặc quy tắc.

blueprint.md có ba phần:
1. Thành phần. Mỗi thành phần: Dùng lại / Mở rộng / Thêm mới, trách nhiệm một câu, thành phần liền kề, story hoặc quy tắc nó phục vụ. Thêm mới phải có lý do không dùng lại được.
2. Tương tác. Một luồng nghiệp vụ quan trọng nhất của chức năng, do người chỉ định; nếu người chưa chỉ định thì lấy luồng của story Must đầu tiên và ghi rõ đã lấy luồng đó. Từng bước: ai làm, hành động, hợp đồng hoặc sự kiện, dữ liệu vào ra, trạng thái đổi. Tách luồng chính và các nhánh ngoại lệ đã có tiêu chí.
3. Dữ liệu và trạng thái. Thực thể dùng lại, mở rộng, hoặc thêm mới; trạng thái; chuyển trạng thái; ràng buộc đồng thời hoặc xử lý lặp. Không tạo thực thể không có bước tương tác nào dùng.

api.md chỉ mô tả hợp đồng mới. Mỗi hợp đồng: cách gọi, vai được gọi, dữ liệu vào, dữ liệu ra, lỗi. Thêm một mục liệt kê hợp đồng đang có mà luồng này chỉ gọi, không sửa.
```

**Verify**

- [ ] Mọi thành phần thêm mới có mặt trong luồng, hoặc được đánh dấu là thừa.
- [ ] Luồng chính đi hết việc của story Must mà nó đại diện, gồm các nhánh ngoại lệ đã có tiêu chí.
- [ ] Chỗ đổi trạng thái dùng chung tuân ràng buộc đồng thời của dự án.
- [ ] `api.md` không đổi hợp đồng đang chạy.
- [ ] Không có kênh liên lạc nào ngoài những gì yêu cầu đã chốt.

### B5 — Rủi ro

| | |
| --- | --- |
| **Chạy khi** | B4 đã chốt |
| **Vai** | Người review. Đề xuất cách giảm rủi ro, không đổi quy tắc |
| **Đính kèm** | `blueprint.md`, `api.md`, `decision.md`, hồ sơ yêu cầu đã chốt |
| **Output** | `{design}/security-reliability-review.md` |

**Thêm vào prompt**

```text
Review thiết kế theo năm nhóm: tranh chấp cùng một tài nguyên, thao tác đến muộn hoặc lặp, một phần việc thất bại, người này thao tác dữ liệu của người khác, mất dữ liệu hoặc không khôi phục được.

Với mỗi nhóm, lấy một tình huống từ tiêu chí chấp nhận của chức năng. Thẻ feature nếu có "tình huống bắt buộc" thì phải phân tích đủ các tình huống đó, ngoài năm nhóm.

Mỗi rủi ro: mô tả, thành phần hoặc bước bị ảnh hưởng, mức Cao/Vừa/Thấp, cách giảm, có cần người quyết thêm không.
Không đổi quy tắc. Thiếu thông tin thì ghi Cần xác nhận.
```

**Verify**

- [ ] Đủ năm nhóm, hoặc nhóm nào không áp dụng thì có một câu vì sao, bám tiêu chí chứ không bỏ trống.
- [ ] Tình huống bắt buộc trên thẻ feature, nếu có, đều được phân tích.
- [ ] Mỗi rủi ro mức Cao có kết quả quan sát được.
- [ ] Người đánh dấu từng rủi ro Cao: giảm theo đề xuất, hoặc chấp nhận và ghi lý do. Còn mức Cao chưa có dấu thì không sang B6.

### B6 — Truy vết

| | |
| --- | --- |
| **Chạy khi** | B5 đã chốt |
| **Vai** | Người review. Chỉ đối chiếu |
| **Đính kèm** | Hồ sơ yêu cầu đã chốt, hồ sơ thiết kế đã chốt |
| **Output** | `{design}/traceability.md` |

**Thêm vào prompt**

```text
Đối chiếu story Must, tiêu chí của các story đã được viết tiêu chí, và quy tắc trong business-rules.md với blueprint.md và api.md.

Mỗi dòng: ID, thành phần hoặc hợp đồng chịu trách nhiệm, trạng thái (Đủ / Một phần / Chưa có), ghi chú.

Cuối file, năm danh sách: yêu cầu chưa có thiết kế, tiêu chí chưa có chỗ đứng, quy tắc bị bỏ, thành phần hoặc hợp đồng không phục vụ yêu cầu nào, câu còn mở.

Không sửa file thiết kế trong lượt này.
```

**Verify**

- [ ] Mọi story Must có ít nhất một thành phần khác trạng thái `Chưa có`, hoặc có lý do Won't.
- [ ] Mọi tiêu chí đã viết có dòng riêng.
- [ ] Thành phần không phục vụ yêu cầu nào đã được người xử lý: bỏ khỏi blueprint, hoặc gắn yêu cầu.
- [ ] Không còn mục `Chưa có` mà thiếu `Cần xác nhận` hoặc quyết định bỏ.

### B7 — Bản nộp của pha yêu cầu và thiết kế

| | |
| --- | --- |
| **Chạy khi** | B6 đã chốt, và hồ sơ dự án có chỗ nộp |
| **Vai** | Người soạn bản rút. Agent chỉ rút từ file đã chốt |
| **Đính kèm** | Hồ sơ yêu cầu và thiết kế đã chốt |
| **Output** | `{submission}/README.md` |

Bỏ bước này nếu dự án không nộp riêng. File làm việc vẫn nằm trong `specs/features/<slug>/`.

**Thêm vào prompt**

```text
Rút bản trình bày từ các file đã chốt. Không thêm quyết định. Mỗi mục vài câu và ghi đường dẫn file nguồn.

Các phần: vấn đề và hai pain point; ba câu hỏi quan trọng và câu còn mở; các story Must và một story minh họa bằng vài tiêu chí; ba finding review và cách người đã xử lý; phạm vi bản này và một chỗ người chọn khác đề xuất của agent; thành phần dùng lại và thành phần thêm; phương án đã chọn, lý do, đánh đổi; luồng chính; các rủi ro mức Cao và quyết định của người; việc còn mở trước khi sang pha hiện thực.
```

**Verify**

- [ ] Mỗi khẳng định tìm lại được trong một file `Đã chốt`.
- [ ] Không có quy tắc nào chỉ xuất hiện ở bản nộp.
- [ ] Phần còn mở đủ để pha sau không bịa những chỗ chưa chốt.

---

## 6. Pha C — Hiện thực

Một vòng chỉ hiện thực một task. C1 chạy một lần cho phạm vi bản này. C2 đến C7 lặp lại cho từng task người chọn. Không gộp nhiều task vào một lượt code.

Mã và test ghi vào `{source}` và `{tests}` của hồ sơ dự án. Trong `specs/` chỉ có nhật ký.

### C1 — Chia task

| | |
| --- | --- |
| **Chạy khi** | Cửa pha C ở mục 8 đã mở |
| **Vai** | Người dẫn kỹ thuật. Chưa viết mã |
| **Đính kèm** | Hồ sơ yêu cầu và thiết kế đã chốt, `{constitution}` |
| **Output** | `{plan}/task-plan.md` |

**Thêm vào prompt**

```text
Chia {feature_name} thành các task hiện thực được riêng. Không viết mã.

Mỗi task: ID T01…, mục tiêu, story và tiêu chí liên quan, thành phần đụng tới (giao diện, hợp đồng, dịch vụ, dữ liệu), task phụ thuộc, mức ưu tiên, độ phức tạp Thấp/Vừa/Cao.

Thứ tự phải tôn trọng phụ thuộc: dữ liệu và chỗ lưu trước, luật nghiệp vụ trước, chỗ nối vào luồng đang chạy sau, hợp đồng và giao diện sau cùng. Mỗi tiêu chí chấp nhận của story Must có ít nhất một task kiểm thử trỏ về nó.

Cuối file đề xuất một task để làm trước, kèm lý do. Cột "Người chọn" để trống.
```

**Verify**

- [ ] Mỗi task có phạm vi một việc và có story hoặc tiêu chí căn cứ.
- [ ] Không task nào làm việc đã ghi ngoài phạm vi hoặc còn `Cần xác nhận` mà chưa được người chấp nhận.
- [ ] Phụ thuộc không thành vòng.
- [ ] Người ghi ID task sẽ làm tiếp vào cuối file, rồi mới chốt.

### C2 — Ngữ cảnh của một task

| | |
| --- | --- |
| **Chạy khi** | C1 đã chốt và cuối file đã có ID task người chọn |
| **Vai** | Người thực hiện. Chưa viết mã, chưa lập kế hoạch code |
| **Đính kèm** | Task đã chọn trong `task-plan.md`, hồ sơ thiết kế đã chốt, `{baseline}`, phần mã hiện có mà task đụng |
| **Output** | `{plan}/tasks/<task-id>/development-context.md` |

**Thêm vào prompt**

```text
Lập ngữ cảnh chỉ cho task {task_id}. Không tóm tắt cả chức năng. Không viết mã.

Ngữ cảnh phải trả lời: task thuộc story và tiêu chí nào; quy tắc nào phải thực thi; thành phần giao diện nào liên quan; dịch vụ và hợp đồng nào dùng lại hoặc phải đổi; dữ liệu và trạng thái nào đổi; file mã hiện có cần đọc; quy ước mã và ràng buộc dự án nào áp vào task này; phụ thuộc, rủi ro, và chỗ Cần xác nhận.

Với mỗi mục ghi: thông tin liên quan, liên quan tới task thế nào, dùng lại hay đổi, căn cứ là story, quy tắc, hoặc tiêu chí nào.

Không thêm quy tắc, hợp đồng, hay giả định mới. Không đề xuất việc ngoài task. Thiếu trong hồ sơ đã chốt thì ghi thiếu, không suy ra.
```

**Verify**

- [ ] Mọi mục trong file đều phục vụ đúng task đã chọn.
- [ ] Story, tiêu chí, và quy tắc của task có mặt đủ.
- [ ] Thành phần đang có được xét để dùng lại trước khi thêm mới.
- [ ] Không có giả định nào thiếu chữ `Cần xác nhận`.
- [ ] Người xử lý hết mục `Cần xác nhận` trước khi chốt. Còn mục đó thì không sang C3.

### C3 — Viết mã

| | |
| --- | --- |
| **Chạy khi** | C2 của task này đã chốt |
| **Vai** | Người thực hiện |
| **Đính kèm** | `development-context.md` đã chốt của task, mã hiện có, quy ước mã của dự án |
| **Output** | Mã trong `{source}`, và `{plan}/tasks/<task-id>/coding-log.md` |

**Thêm vào prompt**

```text
Hiện thực đúng task trong development-context.md. Trước khi viết mã, tóm tắt: thành phần nào đổi hoặc dùng lại, quy tắc nào sẽ được thực thi, giả định nào còn Cần xác nhận.

Sau đó viết mã theo quy ước của mã đang có và theo ràng buộc dự án. Không mở rộng ngoài development context. Không đổi hợp đồng hoặc quy tắc đã chốt; nếu bắt buộc phải đổi thì dừng và ghi vào nhật ký, không tự sửa hồ sơ đã chốt.

coding-log.md gồm: task đã làm, file đã thêm hoặc sửa, quy tắc đã thực thi, giả định, việc của task chưa làm.
```

**Verify**

- [ ] Diff chỉ nằm trong phạm vi task.
- [ ] Quy tắc và tiêu chí của task có chỗ đứng trong mã.
- [ ] Không có quy tắc hoặc hợp đồng mới so với hồ sơ đã chốt. Nếu nhật ký nói cần đổi hồ sơ, người xử lý hồ sơ trước, rồi mới chốt vòng code này.
- [ ] Người đã đọc diff những chỗ đụng luồng đang chạy.

### C4 — Test cho task

| | |
| --- | --- |
| **Chạy khi** | C3 của task này đã chốt |
| **Vai** | Người thực hiện và người kiểm thử |
| **Đính kèm** | Development context đã chốt, mã vừa viết, quy tắc và tiêu chí của task |
| **Output** | Test trong `{tests}`, và `{plan}/tasks/<task-id>/unit-test-report.md` |

**Thêm vào prompt**

```text
Viết test cho đúng task này. Test kiểm tra hành vi quan sát được, không kiểm tra chi tiết cài đặt bên trong.

Mỗi test ghi: tình huống, quy tắc hoặc tiêu chí căn cứ, kết quả kỳ vọng. Thiếu căn cứ thì không viết test cho kết quả bịa.

Chạy test bằng lệnh và cơ sở dữ liệu trong hồ sơ dự án. Không trỏ sang cơ sở dữ liệu khác.

unit-test-report.md gồm: tình huống đã kiểm, quy tắc và tiêu chí đã phủ, phụ thuộc đã giả lập nếu có, tình huống chưa kiểm, giả định. Ghi test nào pass và test nào fail.
```

**Verify**

- [ ] Mỗi test trỏ về một tiêu chí hoặc một quy tắc của task.
- [ ] Có đường chính và ít nhất một ngoại lệ đã có trong tiêu chí của task.
- [ ] Không có test nào khóa một hành vi mà hồ sơ đã ghi là lỗi hoặc còn `Cần xác nhận`.
- [ ] Lệnh test của dự án đã chạy. Fail thì sửa mã hoặc sửa test cho khớp hồ sơ đã chốt, không xóa test để được xanh.

### C5 — Review mã và test

| | |
| --- | --- |
| **Chạy khi** | C4 của task này đã chốt |
| **Vai** | Người review. Lượt này không sửa mã |
| **Đính kèm** | Development context, mã, test, quy tắc và tiêu chí của task, `{constitution}` |
| **Output** | `{plan}/tasks/<task-id>/review-report.md` |

**Thêm vào prompt**

```text
Review mã và test của task. Không sửa mã cho đến khi người chấp nhận từng issue.

Ưu tiên: đúng task và đúng quy tắc, làm hỏng chức năng đang có, quyền sở hữu dữ liệu, thao tác đồng thời trên cùng một tài nguyên, xử lý lỗi, test không phủ tiêu chí quan trọng.

Mỗi issue: mô tả, vị trí, mức Critical / Major / Minor, tác động, đề xuất. Cột "Người quyết" để trống, giá trị sau này là Chấp nhận / Sửa đề xuất / Từ chối.
```

**Verify**

- [ ] Mã không bị sửa trong lượt này.
- [ ] Mỗi issue có mức và chỗ cần xem.
- [ ] Người điền quyết định cho từng issue mức Critical và Major. Được từ chối đề xuất.

### C6 — Sửa đúng issue đã chấp nhận

| | |
| --- | --- |
| **Chạy khi** | C5 đã chốt. Bỏ bước này nếu không có issue nào được chấp nhận; ghi một dòng vào review report |
| **Vai** | Người thực hiện |
| **Đính kèm** | `review-report.md` đã có cột người quyết, mã và test của task |
| **Output** | Mã và test đã sửa, mục "Đã xử lý" trong `review-report.md` |

**Thêm vào prompt**

```text
Chỉ sửa các issue người đã đánh dấu Chấp nhận hoặc Sửa đề xuất. Không sửa issue Từ chối. Không làm thêm việc ngoài các issue đó.

Sau khi sửa, chạy lại lệnh test của dự án. Ghi vào review-report.md: issue đã xử lý, issue chưa xử lý, kết quả test, rủi ro còn lại.
```

**Verify**

- [ ] Diff của lượt này chỉ ứng với issue đã chấp nhận.
- [ ] Test của task và test sẵn có của dự án đều chạy lại.
- [ ] Không còn issue Critical chưa xử lý, trừ issue người cố ý ghi nhận là nợ và lý do nằm trong report.

### C7 — Cửa bàn giao task

| | |
| --- | --- |
| **Chạy khi** | C6 đã xong, hoặc C5 đã chốt và không có issue cần sửa |
| **Vai** | Người dẫn kỹ thuật. Chỉ tổng hợp bằng chứng |
| **Đính kèm** | `task-plan.md`, development context, coding log, unit-test report, review report |
| **Output** | `{plan}/tasks/<task-id>/handoff.md` |

**Thêm vào prompt**

```text
Đánh giá task trước khi sang kiểm thử. Với từng tiêu chí, ghi Đạt hoặc Chưa đạt và nêu bằng chứng:

1. Đúng phạm vi task đã chọn.
2. Quy tắc và tiêu chí liên quan đã được thực thi.
3. Test đã chạy và đạt.
4. Review đã xong.
5. Không còn issue Critical chưa xử lý, trừ nợ người đã ghi nhận.
6. Giả định, hạn chế, và rủi ro còn lại đã ghi trong nhật ký.

Đề xuất một trong hai: PASS — sẵn sàng cho kiểm thử, hoặc FAIL — chưa sẵn sàng. Nếu FAIL, liệt kê việc phải xong trước. Không tự quyết thay người. Cột "Người quyết" để trống.
```

**Verify**

- [ ] Mỗi tiêu chí có bằng chứng trỏ file hoặc kết quả lệnh, không chỉ có chữ Đạt.
- [ ] Người ghi PASS hoặc FAIL. FAIL thì quay lại bước C còn thiếu, không sang pha D cho task này.
- [ ] Task khác chưa làm không bị kéo vào handoff này.

---

## 7. Pha D — Kiểm thử

Chạy khi mọi task định đưa vào vòng này đã có `handoff.md` `Đã chốt` với quyết định người là PASS. Kiểm thử đúng phạm vi các task đó, không mở sang phần chức năng chưa bàn giao. Bước D6 chỉ chạy khi người đã chọn loại đầu cuối ở D1. Không chọn thì D3 chạy ngay sau D2.

### D1 — Ngữ cảnh kiểm thử

| | |
| --- | --- |
| **Chạy khi** | Các handoff của vòng này đã PASS và đã chốt |
| **Vai** | Người dẫn kiểm thử. Chưa viết ca kiểm thử |
| **Đính kèm** | Hồ sơ yêu cầu đã chốt, các handoff PASS, `api.md`, coding log và unit-test report của các task đó |
| **Output** | `{quality}/qa-context.md` |

**Thêm vào prompt**

```text
Lập ngữ cảnh kiểm thử cho đúng phần đã bàn giao. Không tóm tắt cả hệ thống. Không thiết kế ca kiểm thử.

Gồm: phần chức năng sẽ kiểm, thành phần cần kiểm, quy tắc và tiêu chí cần xác minh, luồng và chỗ nối quan trọng, rủi ro cần ưu tiên, loại kiểm thử đề xuất (hợp đồng, tích hợp, đầu cuối). Cột "Người chọn loại kiểm thử" để trống. Nếu đề xuất đầu cuối, ghi rằng bước D6 sẽ phân từng tiêu chí thành trình duyệt, giữ test đã có, hoặc bỏ qua.

Thiếu thông tin thì ghi Cần xác nhận, không giả định.
```

**Verify**

- [ ] Phạm vi khớp các task đã PASS, không thêm story chưa bàn giao.
- [ ] Tiêu chí của các task đó có trong danh sách cần xác minh.
- [ ] Người chọn một hoặc nhiều loại kiểm thử và ghi vào file trước khi chốt.

### D2 — Thiết kế và chạy kiểm thử

| | |
| --- | --- |
| **Chạy khi** | D1 đã chốt và đã có loại kiểm thử người chọn |
| **Vai** | Người kiểm thử |
| **Đính kèm** | `qa-context.md` đã chốt, `api.md`, mã của phần đã bàn giao, tiêu chí liên quan |
| **Output** | Ca kiểm thử và mã test nếu dự án có chỗ đặt, cùng `{quality}/test-execution-report.md` |

**Thêm vào prompt**

```text
Thiết kế và thực hiện đúng loại kiểm thử người đã chọn trong qa-context.md, trừ loại đầu cuối. Loại đầu cuối thuộc bước D6. Không viết ca ngoài phạm vi đó.

Mỗi ca: mục tiêu, quy tắc hoặc tiêu chí căn cứ, dữ liệu hoặc điều kiện ban đầu, kết quả kỳ vọng.

Chạy bằng lệnh và môi trường trong hồ sơ dự án. test-execution-report.md gồm: danh sách ca, Pass hoặc Fail, lỗi hoặc hành vi lạ, tiêu chí đã xác minh, nội dung chưa kiểm.
```

**Verify**

- [ ] Mỗi ca trỏ về một tiêu chí hoặc một quy tắc trong phạm vi đã bàn giao.
- [ ] Người đã chạy hoặc đã xác nhận kết quả, không chỉ nhận báo cáo.
- [ ] Fail được ghi là lỗi quan sát được, chưa kết luận sẵn sàng phát hành.

### D6 — Kiểm thử đầu cuối trên trình duyệt

| | |
| --- | --- |
| **Chạy khi** | D1 đã chốt và người đã chọn loại đầu cuối. D2 đã chốt |
| **Vai** | Người kiểm thử |
| **Đính kèm** | `qa-context.md` đã chốt, `acceptance-criteria.md`, `business-rules.md`, `decision.md` đã chốt, mã giao diện của phần đã bàn giao |
| **Output** | Ca trong `{e2e}`, và `{quality}/e2e-execution-report.md` |

Bỏ bước này khi người không chọn đầu cuối.

**Thêm vào prompt**

```text
Sinh và chạy kiểm thử đầu cuối trên trình duyệt cho đúng phần đã bàn giao. Không thay bộ test hợp đồng và tích hợp đã có ở C4 và D2. Không viết ca cho story ngoài phạm vi vòng này. (playwright)

Đọc acceptance-criteria.md đã chốt. Lập bảng phân lối, mỗi tiêu chí một dòng: mã AC, story, Given, When, Then, và một trong ba lối.

Ở mỗi test case thì comment AC/BL/Flow nó cần phải cover là gì, và comment ở từng step nó đang thực hiện hành động gì tất nhiên là đủ để hiểu (không nên quá dài dòng)

Trình duyệt: Then là việc người dùng nhìn thấy trên màn. Gồm dòng đang chờ, tên đích, mức ưu tiên, đề xuất, hạn, câu thông báo, và nút người bấm.

Giữ test đã có: Then là ràng buộc dữ liệu, hai thao tác cùng lúc, đúng một thời điểm không bấm được trên màn, hoặc một giá trị mà giao diện không tạo ra.

Bỏ qua: story người đã xếp ngoài phạm vi bản này. Then mà decision.md đã đổi thì không kiểm Then gốc. Nếu vẫn đưa lên trình duyệt, ca phải khẳng định đúng đánh đổi đã chốt.

Sinh file ca từ bảng phân lối. Tên ca mang mã AC. Ca chưa có bước bấm thì đánh dấu chưa viết. Sinh lại chỉ cập nhật bảng phân lối và các ca còn đánh dấu chưa viết. Không ghi đè ca đã có bước bấm.

Bước bấm theo When. Kết quả kiểm theo phần Then nhìn thấy được. Đăng nhập qua giao diện của ứng dụng. Một ca có hai vai thì hai phiên trình duyệt.

Chạy bằng {e2e_command}, một luồng, trên cơ sở dữ liệu của {test_command}. Mỗi ca đặt lại dữ liệu trước khi chạy.

e2e-execution-report.md gồm: bảng phân lối, ca Pass, ca Fail, ca còn chưa viết bước bấm, tiêu chí đã xác minh trên trình duyệt, tiêu chí cố ý không đưa lên trình duyệt và lý do.
```

**Verify**

- [ ] Mỗi ca trình duyệt trỏ về một tiêu chí trong phạm vi đã bàn giao.
- [ ] Không có ca cho story người đã xếp ngoài phạm vi.
- [ ] Ca của một Then đã bị `decision.md` đổi khóa đúng đánh đổi đã chốt.
- [ ] Ca đồng thời, đúng một thời điểm, và dữ liệu mà giao diện không tạo được vẫn nằm ở bộ test của C4 hoặc D2.
- [ ] `{e2e_command}` đã chạy. Fail được ghi là lỗi nhìn thấy trên màn, chưa kết luận sẵn sàng phát hành.

### D3 — Phân tích kết quả

| | |
| --- | --- |
| **Chạy khi** | D2 đã chốt. Nếu D1 đã chọn đầu cuối thì D6 cũng đã chốt |
| **Vai** | Người dẫn kiểm thử. Chưa kết luận sẵn sàng phát hành |
| **Đính kèm** | `test-execution-report.md`, `e2e-execution-report.md` nếu có, hồ sơ yêu cầu đã chốt, handoff của các task trong vòng |
| **Output** | `{quality}/test-analysis-report.md` |

**Thêm vào prompt**

```text
Phân tích kết quả kiểm thử. Không kết luận sẵn sàng phát hành.

Nếu có lỗi: mức Critical / Cao / Vừa / Thấp, quy tắc hoặc tiêu chí bị ảnh hưởng, nguyên nhân có thể, hướng xử lý, test hồi quy cần có sau khi sửa.
Nếu không có lỗi: tóm tắt bằng chứng cho thấy phần đã bàn giao đạt phạm vi kiểm thử, và liệt kê phần chưa kiểm. Nếu có e2e-execution-report.md, tính ca trình duyệt vào bằng chứng. Ca còn chưa viết bước bấm nằm ở phần chưa kiểm.

Gồm: tóm tắt chạy test, lỗi, mức ảnh hưởng, nguyên nhân có thể, khuyến nghị hồi quy, việc còn mở.
```

**Verify**

- [ ] Không có câu kết luận phát hành trong file này.
- [ ] Mỗi lỗi có tiêu chí hoặc quy tắc liên quan, và có mức.
- [ ] Người xác nhận lỗi nào đúng và hướng xử lý nào được nhận. Lỗi Critical hoặc Cao chưa có hướng thì không sang D4 với kết quả sẵn sàng.

### D4 — Đánh giá sẵn sàng

| | |
| --- | --- |
| **Chạy khi** | D3 đã chốt |
| **Vai** | Người dẫn kiểm thử. Chỉ tổng hợp bằng chứng |
| **Đính kèm** | `qa-context.md`, `test-execution-report.md`, `e2e-execution-report.md` nếu có, `test-analysis-report.md`, các handoff của vòng |
| **Output** | `{quality}/qa-assessment.md` |

**Thêm vào prompt**

```text
Tổng hợp bằng chứng kiểm thử của phần đã bàn giao. Với từng quy tắc hoặc tiêu chí đã nằm trong phạm vi: đã xác minh chưa, bằng chứng nào, rủi ro hoặc hạn chế còn lại. Tiêu chí xác minh trên trình duyệt lấy bằng chứng từ e2e-execution-report.md khi file đó có.

Đề xuất một trong ba: Sẵn sàng cho bước tiếp / Sẵn sàng với rủi ro đã biết / Chưa sẵn sàng. Nêu căn cứ. Cột "Người quyết" để trống. Không nâng đề xuất thành quyết định.
```

**Verify**

- [ ] Mỗi tiêu chí trong phạm vi có trạng thái và bằng chứng, hoặc được ghi là chưa kiểm.
- [ ] Rủi ro còn lại khớp báo cáo phân tích, không bị bỏ bớt.
- [ ] Người ghi quyết định cuối. Được phép khác đề xuất. Chưa sẵn sàng thì quay lại task tương ứng ở pha C.

### D5 — Bản nộp của pha hiện thực và kiểm thử

| | |
| --- | --- |
| **Chạy khi** | D4 đã chốt, và hồ sơ dự án có chỗ nộp |
| **Vai** | Người soạn bản rút. Agent chỉ rút từ file đã chốt |
| **Đính kèm** | `task-plan.md`, handoff, review report, báo cáo test, `qa-assessment.md` |
| **Output** | `{submission}/README.md` |

Bỏ bước này nếu dự án không nộp riêng.

**Thêm vào prompt**

```text
Rút bản trình bày từ các file đã chốt. Không thêm quyết định. Mỗi mục vài câu và ghi đường dẫn file nguồn.

Các phần: task đã chia và task người đã chọn làm; file hoặc thành phần chính đã thêm và sửa; test và review đã phát hiện gì; chỗ agent làm và chỗ người đã quyết khác; quyết định cửa bàn giao từng task; loại kiểm thử đã chọn và lý do; lỗi quan trọng; quyết định sẵn sàng và căn cứ.
```

**Verify**

- [ ] Mỗi khẳng định tìm lại được trong một file `Đã chốt` hoặc trong kết quả lệnh đã ghi trong báo cáo.
- [ ] Quyết định PASS, FAIL, và mức sẵn sàng là quyết định của người, không phải đề xuất còn trống.
- [ ] Phần chưa làm trong `task-plan.md` không bị viết thành đã xong.

---

## 8. Cửa sang pha sau

Pha C chỉ mở khi đủ các điều sau:

- `prioritized-backlog.md`, `decision.md`, `blueprint.md`, `api.md`, `traceability.md` đang `Đã chốt`.
- Không còn finding mức Cao hoặc rủi ro mức Cao của pha B chưa có quyết định của người.
- Mọi câu `Cần xác nhận` mà task sắp làm sẽ phải thực thi đã được người trả lời, hoặc được ghi là ngoài phạm vi bản này.

Pha D chỉ mở cho những task có `handoff.md` đã chốt với quyết định PASS. Trong pha D, bước D6 chỉ mở khi người đã chọn loại đầu cuối.

Pha E chưa có bước. Khi mở, thêm bước vào mục 9 theo đúng khuôn mục 2. Giữ nguyên ID của pha A, B, C, D.

---

## 9. Agent phải dừng ở đâu

Dừng và hỏi người khi:

- Chưa có thẻ feature.
- Prompt yêu cầu một file `Đã chốt` mà file đó còn `Nháp` hoặc chưa có.
- Làm tiếp sẽ phải bịa một chỗ đang ghi `Cần xác nhận`.
- Việc được yêu cầu thuộc một pha chưa mở, hoặc thuộc task người chưa chọn.
- Hai hồ sơ mâu thuẫn nhau về một quy tắc đã chốt. Không chọn hồ sơ thuận tay. Ghi lệch và chờ người.
- Mã cần một hợp đồng hoặc một quy tắc khác file đã chốt. Sửa hồ sơ theo quyết định của người trước, rồi mới sửa mã.
- Review chưa được người chấp nhận issue mà lượt làm việc định sửa mã.
- Lệnh kiểm thử đòi cơ sở dữ liệu hoặc môi trường khác hồ sơ dự án.

---

## 10. Pha sẽ đắp sau

Pha E — đối chiếu sau khi chạy, và governance — chưa có bước.

---

## Phụ lục — Hồ sơ dự án này

Phụ lục không phải một phần của chuẩn. Repo khác thay cả phụ lục, giữ nguyên mục 1–8.

| Chỗ trống trong prompt | Giá trị ở repo này |
| --- | --- |
| `{constitution}` | `context/boi-canh-chung/10-nguyen-tac-va-rang-buoc.md` |
| `{baseline}` | `context/boi-canh-chung/` (phạm vi, quy tắc, khoảng trống). Khi vào pha B và pha C, thêm `doc/data-model.md`, `doc/backend-flows.md`, `doc/adr/` |
| Gốc feature | `specs/features/<slug>/` |
| `{requirements}` | `specs/features/<slug>/01-requirements/` |
| `{design}` | `specs/features/<slug>/02-design/` |
| `{plan}` | `specs/features/<slug>/03-plan/` |
| `{quality}` | `specs/features/<slug>/04-quality/` |
| `{source}` | `src/`, `public/` |
| `{tests}` | `tests/` |
| `{test_command}` | `npm test`, với `DATABASE_URL` người đã đặt cho cơ sở dữ liệu bài tập |
| `{e2e}` | `e2e/` |
| `{e2e_command}` | `npm run test:e2e`, cùng `DATABASE_URL` với `{test_command}` |
| Công cụ đầu cuối | Playwright (`@playwright/test`), một trình duyệt Chromium, một luồng. Đăng nhập qua form. Hai vai thì hai phiên trình duyệt. Ca chưa viết bước bấm dùng `test.fixme`. Sinh lại không ghi đè ca đã có bước bấm |
| Chỗ nộp | `doc/wb-doc/bai-nop/<đợt>/` — chỉ bản rút, không chứa file làm việc |

Thẻ feature của chức năng đang học, khi bắt đầu thì ghi vào `specs/features/waitlist/brief.md`:

```text
slug: waitlist
ten: Quản lý linh hoạt danh sách chờ
yeu-cau-tho: context/yeu-cau-chuc-nang-moi.md
thu-muc: specs/features/waitlist/
```

Tình huống rủi ro bắt buộc của riêng chức năng này, nếu có, ghi trên thẻ. Không ghi vào mục 5.

Pha A và B là yêu cầu và thiết kế. Pha C và D là hiện thực và kiểm thử. Pha E vẫn để trống ở mục 10.
