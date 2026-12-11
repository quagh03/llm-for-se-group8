# WB-1 · AI Opportunity Matrix

> Activity 2, bước 1 của `WB-1.pdf`.
> Mỗi hoạt động chọn một mức. Mức chọn theo rủi ro trên MedBook đang chạy, không theo mức AI nói chung làm được.

## 1. Ba mức

| Mức | Nghĩa trong bài này |
| --- | --- |
| **Không tham gia** | AI không được thực hiện hoạt động đó. Người làm, hoặc hoạt động chưa tồn tại trong phạm vi demo |
| **Hỗ trợ** | AI được đọc gói ngữ cảnh, được nháp, được chỉ chỗ lệch. Người đọc lại và quyết định trước khi artifact được dùng |
| **Tự động** | AI thực hiện xong và kết quả có hiệu lực mà không có một lần người duyệt nội dung. Chỉ hợp việc đảo được, rủi ro thấp, và đã có kiểm tra độc lập |

MedBook là bản demo dạy học, không có môi trường thử riêng. Hỏng luồng đặt lịch là hỏng buổi học (nguyên tắc I). Vì vậy cột **Tự động** gần như trống ở Day 1. Những chỗ đánh **Tự động** chỉ là chạy kiểm tra có sẵn và đăng kết quả, không sửa sản phẩm.

## 2. Ma trận cơ hội

| Hoạt động | Không tham gia | Hỗ trợ | Tự động | Lý do gắn với MedBook |
| --- | :---: | :---: | :---: | --- |
| Phân tích yêu cầu | | ✓ | | AI đối chiếu đề với HT-BR và HT-GAP, liệt kê câu còn mơ hồ (*X phút*, thứ tự ưu tiên, hủy lịch đã xác nhận có phát đề xuất không). Người chốt nghĩa. Đề và code đang lệch 6/20 dòng (HT-GAP-21); giao AI tự kết luận là chốt sai luật |
| Sinh user story | | ✓ | | AI nháp story từ luật đã chốt, đúng hai vai `patient` và `staff`. Người bỏ story nào biến bác sĩ hoặc Admin thành người dùng |
| Đề xuất kiến trúc | | ✓ | | AI đề xuất bảng, khóa, chỗ móc vào luồng hủy, trong khung ADR-001…007. Người chọn. Tự thêm Redis, cron, ORM là đổi kiến trúc đã chấp nhận |
| Sinh API | | ✓ | | AI nháp endpoint mới theo khuôn `{ data }` / `{ error }`. Người duyệt vì hợp đồng 16 endpoint cũ đóng băng, và vì mã 409/404 trên MedBook dễ bị bắt chước nhầm (HT-GAP-08) |
| Sinh mã nguồn | | ✓ | | Giá trị cao nhất của AI trên case này, sau khi luật và thiết kế đã chốt: route, service, repository, SQL tham số hóa. Người review diff trước khi nhập. AI không được tự sửa `bookAppointment` cho “tiện” |
| Sinh unit test / test tích hợp | | ✓ | | AI nháp test từ tiêu chí, theo khuôn `tests/api.test.js` (HTTP thật, không mock). Người kiểm từng ca trỏ đúng tiêu chí nào. Viết test từ code sẽ khóa lỗi thành đặc tả (nguyên tắc VIII) |
| Code review | | ✓ | | AI tìm SQL nối chuỗi, đổi `slots.status` ngoài giao dịch, body đè `id`, lỗi 500 lộ câu PostgreSQL, seed ghi đè. Người là người phê duyệt review |
| Security review | | ✓ | | AI chỉ chỗ kiểm quyền sở hữu còn nằm ở giao diện, chỗ header giả mạo được (HT-GAP-12). Người quyết có chấp nhận rủi ro demo hay không. AI không được “nâng” auth demo lên JWT (ADR-002) |
| Sinh tài liệu | | ✓ | | AI nháp mô tả từ schema và hợp đồng đã duyệt. Người đối chiếu trước khi tài liệu thành nguồn cho AI buổi sau. Repo đã có tài liệu lệch code; nhân rộng kiểu đó là nhân rộng context drift |
| Release lên production / bản demo dùng chung | ✓ | | | Người bấm đưa bản mới lên bản demo mọi người đang dùng. Chưa có quan sát vận hành, rollback bằng khởi động lại có thể làm app không lên (HT-GAP-01). AI được phép soạn checklist; AI không được thực hiện release |

## 3. Hai câu của đề

### Hoạt động nào AI mang lại nhiều giá trị nhất?

**Sinh mã nguồn cho phần mới, trong ràng buộc đã chốt.**

Phần việc lặp của MedBook rất rõ: một endpoint là route mỏng, service giữ luật và giao dịch, repository giữ SQL, cột trả về camelCase bằng alias. AI làm khối này nhanh và đều, với điều kiện prompt có đủ ba thông tin xuyên suốt ở Activity 1 cùng schema và hợp đồng API đã duyệt.

Giá trị đứng ngay sau là **phân tích yêu cầu bằng cách đối chiếu đề với hiện trạng**. Một giờ AI đọc `08-khoang-trong.md` và chỉ ra đề nói có thông báo nhưng repo không có, đáng giá hơn nhiều giờ AI sinh story trông đầy đủ. Không có bước đối chiếu đó thì mã sinh ra càng nhanh, rework càng đắt.

Hai hoạt động này cố ý để ở mức **Hỗ trợ**. Giá trị đến từ tốc độ nháp và độ phủ, không đến từ việc bỏ người ra khỏi vòng.

### Hoạt động nào AI có nhiều rủi ro nhất?

**Sinh mã nguồn khi diff chạm luồng đang chạy, và release bản đó.**

Rủi ro không nằm ở chỗ AI viết một file mới. Rủi ro nằm ở chỗ AI sửa chỗ đã đúng:

- `appointmentService` đặt và hủy lịch trong một giao dịch, khóa dòng slot hoặc khóa dòng lịch.
- Unique index từng phần bảo đảm một slot một lịch hoạt động.
- `slotService.updateSlot` đã có khe hở đồng thời (HT-GAP-10). AI “dọn” khe này hoặc nhân khe này sang luồng đề xuất đều có thể làm hai lịch hoạt động, hoặc làm `npm test` xanh trong khi người thứ hai nhận 500.
- Seed chạy mỗi lần khởi động. AI sửa seed cho tính năng mới mà vẫn `UPDATE` lịch mẫu theo id cố định sẽ làm app `process.exit(1)` (HT-GAP-01).

Release đứng riêng ở cột **Không tham gia** vì đây là hành động không đảo an toàn trên chính codebase này. Sinh mã vẫn ở cột Hỗ trợ vì nhóm cần AI để viết, nhưng mọi diff đụng `appointments`, `slots.status`, `migrate.js`, `seed.js` là diff người phải đọc hết.

Hoạt động rủi ro kế tiếp là **phân tích yêu cầu nếu bị coi là tự động**. AI điền *X phút* và thứ tự ưu tiên cho đủ bài, rồi các phase sau dùng các con số đó như thể bệnh viện đã ký.
