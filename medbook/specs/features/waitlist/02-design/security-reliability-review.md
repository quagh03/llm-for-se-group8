Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Rủi ro thiết kế

> **Bước:** B5 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người review. Đề xuất cách giảm. Không đổi quy tắc, không sửa `blueprint.md`, `api.md`, `decision.md`.
> **Người quyết:** người dùng, 2026-12-09. Bốn dấu ở mục 3.
> **Nguồn đã đọc:** `blueprint.md`, `api.md`, `decision.md` (đều Đã chốt), `acceptance-criteria.md`, `business-rules.md`, `brief.md`, `requirement-review.md`, `prioritized-backlog.md`, `10-nguyen-tac-va-rang-buoc.md`.
> **Phương án đang review:** 2. `waitlistService` trong cùng tiến trình Express. Thân `cancelAppointment`, `bookAppointment`, `createSlot`, `updateSlot` giữ nguyên.

Năm nhóm đều áp vào tiêu chí của chức năng này. Không nhóm nào bỏ trống. Ba tình huống trên thẻ feature được phân tích ở mục 2, ngoài năm nhóm. US-12 … US-16 không có hợp đồng trong bản đã chấm; chỗ tiêu chí của các story đó đụng tình huống trên thẻ vẫn được ghi, và lượt này không thêm hợp đồng.

Mỗi rủi ro có kết quả nhìn được trên dữ liệu hoặc trên response. Mức Cao đã có dấu ở mục 3. Thiếu chỗ để chốt cách giảm thì ghi Cần xác nhận. Không bịa request, không thêm việc nền, không sửa HT-API-01 … HT-API-16.

## 1. Năm nhóm

### 1.1 Tranh chấp cùng một tài nguyên

Tình huống lấy từ tiêu chí: **AC-04.5**. Suất chưa có lịch đang hoạt động. Hai bệnh nhân cùng có đề xuất cho suất đó. Cả hai chấp nhận. Một người được ghi nhận trước. Người đó có lịch. Người kia không có lịch. Suất chỉ có một lịch đang hoạt động.

Đường mời của bản này không tạo hai đề xuất `open` trên một slot. Chỉ mục `one_open_offer_per_slot` và câu trong blueprint («đường mời thường vẫn một đề xuất `open`») khóa cửa đó. RV04 đã chốt: không đòi hai đề xuất đã mở sẵn. AC-04.5 trên file tiêu chí vẫn Given hai đề xuất. Lượt này không sửa tiêu chí. Ca hai bệnh nhân dựng được với thiết kế hiện có là một lời `POST /api/waitlist-offers/:id/respond` và một lần đặt thường HT-API-12 trên cùng slot còn `available`.

| | |
| --- | --- |
| **SR01** | **Mô tả.** `bookAppointment` khóa slot, thấy `available`, ghi lịch và trả 201. Hàm đó không đọc đề xuất. Decision đã chấp nhận cửa này: HT-API-12 vẫn 201 khi slot còn `available`, và B4 không khép AC-10.17 bằng cách sửa thân hàm. Đề xuất `open` còn nguyên cho đến khi người được mời gửi phản hồi. Khi người đó chấp nhận, slot đã có lịch. Blueprint nói vi phạm `one_active_appointment_per_slot` thì rollback cả giao dịch và trả «Suất đã có người nhận», đồng thời nói nếu người kia còn đề xuất `open` thì đề xuất thành `closed`. Lệnh đóng nằm trong giao dịch vừa rollback thì không còn sau khi hàm trả lời. WL-BR-35 đòi đề xuất của người thua được đóng. |
| **Thành phần hoặc bước** | `appointmentService.bookAppointment` (HT-API-12); giao dịch chấp nhận trong `waitlistService`; chỉ mục `one_active_appointment_per_slot`; `POST /api/waitlist-offers/:id/respond`. |
| **Mức** | Cao |
| **Kết quả quan sát được** | Slot có đúng một lịch đang hoạt động. Response của lời chấp nhận là 409 «Suất đã có người nhận». `waitlist_offers.status` của đề xuất đó vẫn `open`. Người được mời vẫn còn một đề xuất chưa kết thúc, nên suất khác bỏ qua họ (WL-BR-15) cho đến khi có request khác đổi đề xuất này. |
| **Cách giảm** | Giữ nguyên `bookAppointment`. Cửa đặt thường trong lúc đề xuất đang mở là đánh đổi đã ghi ở mục Người chọn; lượt này không hỏi lại. Với lời chấp nhận thua: rollback giao dịch lỗi, rồi mở một giao dịch mới, khóa đúng slot, và chỉ khi slot đã có lịch đang hoạt động thì `update … where id = $1 and status = 'open'` sang `closed`, `closed_reason` `not_valid`. Commit giao dịch mới, sau đó trả 409 «Suất đã có người nhận». Giao dịch đóng không commit thì vẫn câu 409 đó. Không trả câu của PostgreSQL. Không mời người kế, vì slot đã có chủ (WL-BR-28, AC-04.7). Không việc nền. Ca hai request chấp nhận cùng một đề xuất vẫn dùng câu update có điều kiện đã viết: một lời thành `accepted`, lời kia 409 «Đề xuất đã kết thúc». Nguyên tắc VIII: ca đồng thời cho chỉ mục một lịch đang hoạt động trên một slot. |
| **Cần người quyết thêm** | Đã chốt ở mục 3. Giao dịch đóng nằm sau rollback. |

| | |
| --- | --- |
| **SR02** | **Mô tả.** F-2 trong `cancelAppointment` khóa dòng lịch rồi mới `update` slot. Chấp nhận trong `waitlistService` khóa slot rồi mới khóa lịch đang hoạt động của bệnh nhân. Blueprint đã ghi hai giao dịch này có thể chờ nhau. Chỉ mục không gỡ chờ khóa. Cửa hẹp gặp AC-04.8: bệnh nhân còn lịch đang hoạt động trên đúng slot của đề xuất, vừa hủy lịch đó vừa chấp nhận đề xuất. PostgreSQL hủy một trong hai giao dịch khi phát hiện deadlock. |
| **Thành phần hoặc bước** | `appointmentService.cancelAppointment`; giao dịch chấp nhận trong `waitlistService`; `slotRepository.findForUpdate` và `updateStatus`. |
| **Mức** | Vừa |
| **Kết quả quan sát được** | Một request trả lỗi, request kia commit. Giao dịch bị hủy không đổi lịch, slot, đề xuất. Nếu phía hủy bị hủy giao dịch, thân `cancelAppointment` không dịch lỗi: câu PostgreSQL có thể ra theo HT-GAP-06. Phía `waitlistService` trả câu tiếng Việt, không kèm `error.message`. |
| **Cách giảm** | Không sửa F-2 và không đảo thứ tự khóa đã chốt trong `waitlistService`. Người gọi gửi lại thao tác vừa lỗi. Lỗi 40P01 của phía chờ đi qua nhánh «lỗi khác» của `waitlistService` thành `httpError` tiếng Việt. HT-GAP-06 trên đường hủy cũ nằm ngoài lượt này. |
| **Cần người quyết thêm** | Không. Cửa sổ và việc không sửa F-2 đã nằm trong blueprint. |

| | |
| --- | --- |
| **SR03** | **Mô tả.** AC-01.5: ghi thêm cho đúng đích đang còn dòng thì lần sau bị từ chối, dòng cũ giữ `recorded_at`. Hai request cùng lúc là cùng việc đó, trước khi một dòng `active` đã hiện ra cho lần kiểm tra ở service. |
| **Thành phần hoặc bước** | `POST /api/waitlist-entries`; chỉ mục `one_active_waitlist_entry_per_patient_doctor` và `one_active_waitlist_entry_per_patient_specialization`. |
| **Mức** | Thấp |
| **Kết quả quan sát được** | Một response 201, một response 409 «Đã có dòng chờ cho đích này». Còn một dòng `active`. `recorded_at` của dòng đó không đổi. |
| **Cách giảm** | Giữ chỉ mục một phần đã viết trong blueprint. Service bắt vi phạm và trả đúng câu 409 của hợp đồng. Ca đồng thời theo nguyên tắc VIII. |
| **Cần người quyết thêm** | Không. |

### 1.2 Thao tác đến muộn hoặc lặp

Tình huống lấy từ tiêu chí: **AC-04.3**. Đề xuất đã qua thời điểm hết hạn và đang là quá hạn. Bệnh nhân chấp nhận. Không nhận. Đề xuất giữ quá hạn. Không tạo lịch. Đề xuất của người đang được xét sau, nếu còn trong hạn, giữ nguyên. Người chấp nhận muộn nhận là đã hết hạn.

Đúng `expiresAt` vẫn là trong hạn (AC-04.2). Qua `expiresAt` mới vào AC-10.5. Hợp đồng phản hồi đã viết cả hai mốc.

| | |
| --- | --- |
| **SR04** | **Mô tả.** Request chấp nhận thấy đề xuất còn `open` mà thời điểm hiện tại đã qua `expiresAt`: đề xuất thành `expired`, phép chọn người kế chạy theo AC-10.5, lựa chọn không thành chấp nhận, 409 «Đã hết hạn». Hai request cùng đụng một đề xuất vừa qua hạn (chấp nhận và `GET /api/my-waitlist`, hoặc hai lần chấp nhận) có thể cùng đọc `open` rồi cùng quyết định ghi. Câu `update … where status = 'open' returning id` đã có. Nhánh không có dòng trả về chưa được viết. Request thua vẫn mời người kế thì đụng `one_open_offer_per_slot` và rollback cả việc của request đó. |
| **Thành phần hoặc bước** | `POST /api/waitlist-offers/:id/respond`; `GET /api/my-waitlist` và `GET /api/waitlist` vì hai GET cũng chạy phép so hạn; khóa slot rồi mới update trong `waitlistService`. |
| **Mức** | Vừa |
| **Kết quả quan sát được** | Không có lịch mới cho người chấp nhận muộn. Đề xuất của họ là `expired`. Nếu request thua không xét `returning`: response lỗi tiếng Việt thay vì 409 «Đã hết hạn», và sau rollback không có đề xuất kế thứ hai. Người đang được xét sau, nếu đã có đề xuất còn trong hạn do request thắng tạo, giữ đề xuất đó. |
| **Cách giảm** | Sau khi đã khóa slot, đọc lại `status` và `expires_at`. Update trả về không dòng thì dừng: không tạo đề xuất kế, không tạo lịch, không ghi tin của lượt đó. Câu 409 lấy từ `api.md`, không gộp mọi trạng thái khác `open` vào «Đã hết hạn». Chấp nhận khi đề xuất đã `expired`: 409 «Đã hết hạn». Chấp nhận khi đã `accepted`, `declined` hoặc `closed`, và từ chối khi không còn `open`: 409 «Đề xuất đã kết thúc». Hai GET vẫn 200. Mọi nhánh so hạn trong `waitlistService` dùng một cách lấy giờ của blueprint: giờ hiện tại đổi sang UTC+7, cột slot là giờ tường, không cộng 7 giờ vào cột, không trộn `now()` của PostgreSQL với giờ của request. Đúng bằng `expiresAt` đi nhánh AC-04.2. |
| **Cần người quyết thêm** | Đã chốt ở mục 3. |

| | |
| --- | --- |
| **SR05** | **Mô tả.** Gọi lại `POST /api/waitlist/activations` cho một lịch đã `cancelled`. Đã có đề xuất hoặc tin mang `source_appointment_id` thì không tạo đề xuất đầu và không ghi thêm tin. Chưa có dòng nào mang mã đó thì chạy phép chọn lại. AC-10.8: lần hủy trả 404, 409 hoặc 403 thì view không gọi kích hoạt. Bấm Hủy lần nữa sau một hủy đã thành công rơi vào 409 «Lịch hẹn đã bị hủy» và cũng không gọi kích hoạt. Route kích hoạt vẫn nhận lời gọi lại; nút Hủy không phải cửa gọi lại. |
| **Thành phần hoặc bước** | `POST /api/waitlist/activations`; `patient.js` và `staff.js` hàm `cancelAppointment`; HT-API-16. |
| **Mức** | Thấp cho chính route. Việc nút Hủy không gọi lại nằm ở SR07. |
| **Kết quả quan sát được** | Lần gọi lại khi đã có chuỗi: 200, đề xuất `open` hiện có hoặc `offer` null kèm tin đã ghi, số đề xuất của `source_appointment_id` không tăng. Hai kích hoạt lần đầu cùng lúc: giao dịch sau chờ khóa slot, thấy chuỗi của giao dịch trước, không tạo đề xuất thứ hai. |
| **Cách giảm** | Giữ kiểm «đã có chuỗi» sau `findForUpdate` của slot, trong cùng giao dịch, trước khi ghi. Tin kết cục (`under_30`, `no_candidate`, và các kind không gửi) chỉ ghi trong commit của quyết định không gửi. Một tin đã commit với `source_appointment_id` cũng chặn lần chọn lại, đúng câu blueprint. |
| **Cần người quyết thêm** | Không. |

### 1.3 Một phần việc thất bại

Tình huống lấy từ tiêu chí: **AC-10.1**. Hủy lịch đang hiệu lực thành công thì lịch đã hủy, và đúng một đề xuất đầu tiên được tạo cho dòng Khẩn trong Given đó. Thiết kế chia việc này thành hai request. HT-API-16 commit hủy và đưa slot về `available`. `POST /api/waitlist/activations` là request sau, do view gọi.

| | |
| --- | --- |
| **SR07** | **Mô tả.** Hủy đã commit. Lời gọi kích hoạt không chạy, hoặc chạy và lỗi trước commit: người rời trang sau toast «Đã hủy lịch hẹn», mạng đứt, hoặc `waitlistService` rollback. Không có việc nền (WL-BR-19, RV03). AC-10.8 cấm view gọi kích hoạt khi lần hủy không thành công, nên bấm Hủy lại không mở chuỗi. Decision đã bắt route kích hoạt gọi lại được cho lịch `cancelled`, và bắt lỗi route đó không đổi mã HT-API-16. Blueprint bước 9 chỉ toast lỗi bước 4 rồi vẫn phát `medbook:reload`. Chưa có bước view gọi lại route. |
| **Thành phần hoặc bước** | Bước 2 và bước 4 của luồng AC-10.1 trong `patient.js` và `staff.js`; `POST /api/waitlist/activations`; `appointmentService.cancelAppointment`. |
| **Mức** | Cao |
| **Kết quả quan sát được** | Người hủy thấy toast đã hủy. Nếu bước 4 lỗi, thấy toast lỗi riêng. Lịch là `cancelled`. Slot là `available`. Không có dòng `waitlist_offers` và không có dòng `waitlist_messages` với `source_appointment_id` của lịch đó. Bệnh nhân Khẩn trong Given AC-10.1 không thấy đề xuất. Bấm Hủy lần nữa nhận 409 «Lịch hẹn đã bị hủy» và vẫn không có đề xuất. Response cũ của HT-API-16 không đổi. |
| **Cách giảm** | Khi bước 4 lỗi, view gọi lại đúng một lần `POST /api/waitlist/activations` với cùng `appointmentId`. Không vòng lặp. Route đã định nghĩa lần gọi này: chưa có chuỗi thì chạy phép chọn, đã có chuỗi thì trả chuỗi hiện có. Toast lỗi giữ lại nếu lần gọi lại cũng lỗi. Vẫn phát `medbook:reload` sau lần gọi cuối, để màn không tải lại trước khi kích hoạt chạy. Không sửa HT-API-16. Không thêm việc nền. Người rời trang trước khi bước 4 được gửi, hoặc hủy gọi thẳng HT-API-16, không qua hai hàm view, vẫn không có đề xuất: đó là đánh đổi đã chốt, không hỏi lại. |
| **Cần người quyết thêm** | Đã chốt ở mục 3. View gọi lại đúng một lần. |

Trong một lần gọi `waitlistService`, mọi ghi nằm trong một giao dịch. Chấp nhận (lịch, slot `booked`, gỡ đúng dòng chờ, hai tin) và từ chối kèm phép chọn người kế (AC-10.6) rollback cả cụm nếu commit không xong. Kết quả nhìn được khi giao dịch đó lỗi: đề xuất vẫn `open`, không có lịch mới, không có đề xuất kế. Người gọi nhận câu tiếng Việt và gửi lại được. Mức của chính cụm này là Thấp khi còn đúng một giao dịch. Tách người kế sang giao dịch thứ hai trong cùng request sẽ để người đã từ chối ở `declined` mà không có người kế, và WL-BR-23 không mời lại đúng người đó. Blueprint đã cấm tách đó. Không lập rủi ro riêng.

Chặn giờ trong hạn đề xuất là một phần việc khác đã được nhận. HT-API-11 đưa slot `available` sang `booked` mà không gọi `waitlistService`. Đề xuất vẫn `open`. Người đang giữ đề xuất không nhận suất khác (WL-BR-15). Mở chặn không chọn người (AC-10.9). Decision đã ghi đánh đổi này. Lượt này không thêm luật đóng đề xuất khi chặn giờ. Cần người quyết thêm: Không.

### 1.4 Người này thao tác dữ liệu của người khác

Tình huống lấy từ tiêu chí: **AC-04.9**. Người không phải bệnh nhân của đề xuất, kể cả nhân viên, hoặc người chưa đăng nhập, gửi chấp nhận. Đề xuất không đổi. Không tạo lịch. Người không đủ quyền nhận là không đủ quyền. Người chưa đăng nhập nhận kết quả thiếu người dùng hợp lệ.

| | |
| --- | --- |
| **SR09** | **Mô tả.** Hợp đồng đã chốt 403 «Không đủ quyền» khi người gọi không phải bệnh nhân đứng trên đề xuất. US-12 không có hợp đồng, nên nhân viên gọi `POST /api/waitlist-offers/:id/respond` cũng 403 và không trả lời thay. Cùng kiểu kiểm chủ cho ghi hộ (AC-01.6), gỡ hộ (AC-02.3), xem phần của người khác (AC-03.5, AC-09.4), và kích hoạt lịch của bệnh nhân khác (403, không chọn người). Route không quyết định dòng nào là của người gọi. Việc đó nằm trong `waitlistService`. Header `X-Demo-User-Id` giả mạo được là ràng buộc bài tập đã chốt; lượt này không đổi cách đăng nhập. |
| **Thành phần hoặc bước** | `demoAuth`; `waitlistService` tại `respond`, `POST /api/waitlist-entries`, `remove`, `GET /api/my-waitlist`, `GET /api/waitlist`, `POST /api/waitlist/activations`. |
| **Mức** | Thấp |
| **Kết quả quan sát được** | Với AC-04.9: 403 hoặc 401, `waitlist_offers.status` không đổi, không có dòng `appointments` mới. `GET /api/my-waitlist` không có tham số chọn bệnh nhân khác; `entries`, `offers`, `messages` chỉ của người đang đăng nhập. Bệnh nhân gọi `GET /api/waitlist` nhận 403. |
| **Cách giảm** | Giữ kiểm `offer.patient_id` và `entry.patient_id` trong service, sau `demoAuth`. Bệnh nhân tự ghi lấy `patientId` từ `req.user.patientId`. Body có `patientId` của người khác thì 403, không tạo dòng. Tin `audience` `patient` chỉ ra ở hợp đồng của đúng bệnh nhân đó. |
| **Cần người quyết thêm** | Không. |

| | |
| --- | --- |
| **SR10** | **Mô tả.** `appointmentRepository.findDetailedById` đang trả `patientPhone`. Chấp nhận và kích hoạt đọc lịch qua repository này. Hợp đồng mới cấm số điện thoại và mật khẩu trong `data`. Blueprint bắt service bỏ hai thứ đó trước khi ghi tin và trước khi trả HTTP. Một nhánh trả nguyên bản ghi repository thì lộ số điện thoại của bệnh nhân trên lịch vào response danh sách chờ. |
| **Thành phần hoặc bước** | `waitlistService` khi chấp nhận và khi kích hoạt; thân response của `POST /api/waitlist-offers/:id/respond` và của `POST /api/waitlist/activations`. |
| **Mức** | Thấp |
| **Kết quả quan sát được** | Response và dòng `waitlist_messages` không có trường số điện thoại, không có mật khẩu. Có trường đó là lệch hợp đồng. |
| **Cách giảm** | Dựng object trả về từ các trường đã liệt kê trong `api.md`. Không gửi thẳng kết quả `findDetailedById`. |
| **Cần người quyết thêm** | Không. |

`GET` của bệnh nhân có thể hết hạn đề xuất của chính họ và tạo đề xuất cho người kế. Response của họ không kèm đề xuất người kế. Đó là AC-10.5 và WL-BR-36, không phải quyền xem dữ liệu người khác.

### 1.5 Mất dữ liệu hoặc không khôi phục được

Tình huống lấy từ tiêu chí: **AC-10.5**. Đề xuất đang chờ, thời điểm hiện tại qua hạn ghi trên đề xuất. Đề xuất thành quá hạn, dòng chờ còn, người đó không được xét lại đúng suất, rồi mời người kế nếu lần gửi còn ít nhất 30 phút. Phép so nằm trong request. Không có request thì chuỗi đứng.

Việc hủy đã xong mà không có dòng đề xuất để khôi phục là SR07. Nhóm này ghi chỗ dữ liệu còn, và chỗ lần chạy lại không tìm lại được người của thời điểm hủy.

| | |
| --- | --- |
| **SR11** | **Mô tả.** Không ai mở MedBook và không ai gọi route đụng đề xuất. `expires_at` đã qua. `status` vẫn `open`. Người kế chưa được mời. Dòng đề xuất không bị xóa. RV03 và WL-BR-19 đã chốt không có việc nền. |
| **Thành phần hoặc bước** | Đề xuất `open` trong `waitlist_offers`. Request được phép so hạn: kích hoạt ngay trước lúc định gửi, `GET /api/my-waitlist`, `GET /api/waitlist`, `POST /api/waitlist-offers/:id/respond`, gỡ dòng đang giữ đề xuất. |
| **Mức** | Vừa |
| **Kết quả quan sát được** | Trước request tiếp theo: `status` là `open` và thời điểm hiện tại lớn hơn `expires_at`. Không có đề xuất kế. Sau một request trong danh sách trên: đề xuất thành `expired`, và có nhiều nhất một đề xuất mới nếu lần gửi còn ít nhất 30 phút. |
| **Cách giảm** | Không thêm `setInterval`, tiến trình ngoài, hay thư viện hẹn giờ. Giữ danh sách request đã viết trong blueprint. |
| **Cần người quyết thêm** | Không. RV03 đã nhận chuỗi đứng khi không có request. |

Lần gọi lại kích hoạt khi chưa có dòng nào mang `source_appointment_id` chạy phép chọn trên dữ liệu lúc gọi, không trên dữ liệu lúc hủy.commit. Nhân viên đổi mức, hoặc có dòng chờ mới, trong khoảng giữa hai request thì người được mời có thể khác người đứng đầu ngay sau hủy. Không có bản ghi lựa chọn dở. Luật chưa giữ người của thời điểm hủy. Lượt này không thêm bản ghi đó. Mức Thấp. Cần người quyết thêm: Không. Cách rút khoảng này là SR07.

Ba bảng mới không bị `seed.js` ghi đè. Nạp lại không xóa dòng chờ, đề xuất, tin. Gỡ dòng chuyển `removed` và giữ dòng. `entry_id` trên đề xuất còn trỏ sau khi dòng bị gỡ. Đây không phải rủi ro mở.

## 2. Tình huống bắt buộc trên thẻ

### 2.1 Hai bệnh nhân chấp nhận cùng một slot gần như đồng thời

Tiêu chí: AC-04.5. Luật: WL-BR-35, HT-BR-08. Phân tích đầy đủ là SR01.

Phần tình huống này thêm một chỗ mà năm nhóm chưa kết: Given trên file tiêu chí (hai đề xuất cùng tồn tại) không dựng được bằng đường mời. Chỉ mục `one_open_offer_per_slot` từ chối đề xuất `open` thứ hai. Hai lời `respond` trên cùng một đề xuất chỉ tới được từ bệnh nhân đứng trên đề xuất (AC-04.9 chặn người kia). Người ghi nhận trước có lịch. Lời còn lại của cùng bệnh nhân nhận 409 «Đề xuất đã kết thúc» nếu câu update có điều kiện còn đúng. Ca hai bệnh nhân khác nhau mà bản này làm được là chấp nhận danh sách chờ với đặt thường. SR01 là lỗ lệnh đóng bị rollback nuốt. Không khoanh bằng số giây, đúng WL-BR-35.

Cần xác nhận: không. RV04 và blueprint đã chọn cách đọc. Giao dịch đóng sau rollback đã có dấu ở SR01, mục 3.

### 2.2 Thông báo gửi thất bại nhưng offer vẫn đang đếm thời gian

Tiêu chí: AC-03.2 (US-03, Must), AC-16.1 và AC-16.2 (US-16, Should, không có hợp đồng trong bản đã chấm). Luật: WL-BR-38.

| | |
| --- | --- |
| **SR14** | **Mô tả.** Tin là dòng `waitlist_messages`, tách khỏi đề xuất. «Chưa tới» là `status` `not_delivered` trong khi đề xuất còn `open` và `expires_at` không đổi. Cột mặc định `recorded`. Blueprint ghi không có request nào ghi `not_delivered`, và để Cần xác nhận số 5. Bệnh nhân chưa mở ứng dụng không được đổi trạng thái đó. Vì không có bước ghi, mọi tin do hủy, chấp nhận, từ chối, quá hạn tạo ra đều `recorded`. Hạn không đổi và bệnh nhân không có tin lỗi là đúng cả khi tin `recorded`. Hai việc đó không chứng minh được Given «tin gửi không tới». |
| **Thành phần hoặc bước** | `waitlist_messages.status`; `GET /api/my-waitlist`; `GET /api/waitlist` trường `patientMessageStatus`; mọi bước ghi tin trong `waitlistService`. |
| **Mức** | Cao |
| **Kết quả quan sát được** | Sau các route của bản này, tin bệnh nhân là `recorded`. `GET /api/waitlist` không có `patientMessageStatus` bằng `not_delivered` nếu không có tay ghi cột. `GET /api/my-waitlist` không thêm một tin lỗi. `expiresAt` trên đề xuất là hạn đã ghi. AC-16.2 không có route gửi lại, nên không có thao tác nào tính lại hạn, và cũng không có thao tác gửi lại để kiểm «hạn không tính lại từ lúc gửi lại». |
| **Cách giảm** | Giữ cột, mặc định `recorded`, và cách đọc đã viết: bệnh nhân không nhận tin lỗi; nhân viên thấy `patientMessageStatus`; hạn là `expires_at` đã lưu. Không thêm SMS, email, việc nền. Ca kiểm của RV06 được dựng bằng trạng thái bản ghi. Đó chưa phải thao tác của người dùng. Không bịa route ghi `not_delivered` trong lượt này. |
| **Cần người quyết thêm** | Đã chốt ở mục 3. Không có request ghi `not_delivered`. |

### 2.3 Bệnh nhân chấp nhận offer sau khi offer đã hết hạn

Tiêu chí: AC-04.3 và AC-12.3. Luật: WL-BR-25. Phân tích đường bệnh nhân là SR04.

AC-04.3 nằm trong `POST /api/waitlist-offers/:id/respond`. Qua hạn thì không có lịch, đề xuất thành `expired` nếu request này là request làm phép so, người gọi nhận 409 «Đã hết hạn». Đề xuất `open` của người đang được xét sau giữ nguyên khi đề xuất của người muộn đã `expired` từ trước request. Nhánh 0 dòng của SR04 đã có dấu ở mục 3: request thua không mời người kế.

AC-12.3 là nhân viên chấp nhận thay sau hạn. Bản đã chấm không có hợp đồng US-12. Nhân viên gọi route phản hồi thì 403, đề xuất không đổi, không tạo lịch (AC-04.9). Kết quả «nhận ra nhân viên là người gửi» và câu «đã hết hạn» gắn với lần trả lời thay không xảy ra trên hợp đồng này. Lượt này không thêm route trả lời thay. Cần người quyết thêm: Không. Backlog để US-12 ngoài Must, decision không mở hợp đồng đó.

Đúng thời điểm hết hạn không thuộc tình huống này. AC-04.2 vẫn chấp nhận. Cách lấy giờ nằm trong cách giảm của SR04.

## 3. Mức Cao đã có dấu

Mỗi dòng: giảm theo cách đã viết, hoặc chấp nhận và ghi lý do. Dấu của người dùng, 2026-12-09.

| ID | Mức | Việc cần dấu | Người quyết |
| --- | --- | --- | --- |
| SR01 | Cao | Đóng đề xuất ở giao dịch sau rollback khi chấp nhận thua chỉ mục một lịch đang hoạt động. Cửa HT-API-12 trả 201 trong lúc đề xuất đang mở giữ nguyên đánh đổi đã chốt. | Giảm theo đề xuất. Giữ `bookAppointment`. Sau rollback, giao dịch mới khóa đúng slot. Chỉ khi slot đã có lịch đang hoạt động thì đề xuất `open` sang `closed`, `closed_reason` `not_valid`, vì slot không còn trống (AC-04.7). Không mời người kế. Rồi 409 «Suất đã có người nhận». Giao dịch đóng không commit thì vẫn câu 409 đó, không câu PostgreSQL, không việc nền. |
| SR07 | Cao | View gọi lại `POST /api/waitlist/activations` khi lời gọi kích hoạt lỗi. Không sửa HT-API-16. | Giảm theo đề xuất. `patient.js` và `staff.js` gọi lại đúng một lần khi bước 4 lỗi. Lần gọi lại cũng lỗi thì giữ toast lỗi, rồi `medbook:reload`. Không vòng lặp. Không sửa HT-API-16. Không việc nền. Phần còn được chấp nhận: người rời trang trước khi bước 4 được gửi, hoặc hủy gọi thẳng HT-API-16, vẫn không có đề xuất. |
| SR14 | Cao | Request nào ghi `not_delivered`, hoặc chấp nhận AC-03.2 chỉ dựng bằng trạng thái đã cài trên bản ghi. | Chấp nhận. Không có request của bản này ghi `not_delivered`. Tin do route tạo ra là `recorded`. AC-03.2 dựng bằng dòng đã cài `not_delivered`: bệnh nhân vẫn thấy đề xuất và `expiresAt` đã ghi, không có tin lỗi; nhân viên thấy `patientMessageStatus`. Bệnh nhân chưa mở ứng dụng không đổi trạng thái. AC-16.1 và AC-16.2 ngoài hợp đồng đã chấm. |

SR04 mức Vừa. Cùng lượt đã chốt nhánh update trả về không dòng, để hiện thực không mời người kế lần thứ hai.

| ID | Mức | Việc cần dấu | Người quyết |
| --- | --- | --- | --- |
| SR04 | Vừa | Nhánh không có dòng trả về của câu update `status = 'open'`. | Giảm theo đề xuất. Câu trả về lấy từ `api.md`. Update không trả dòng thì không đề xuất kế, không lịch, không tin của lượt đó. Chấp nhận khi đã `expired`: 409 «Đã hết hạn». Chấp nhận khi đã `accepted`, `declined` hoặc `closed`, và từ chối khi không còn `open`: 409 «Đề xuất đã kết thúc». Hai GET vẫn 200. Đúng bằng `expiresAt` đi AC-04.2. |

## 4. Cần xác nhận

Hai chỗ của lượt này đã có dấu ở mục 3.

| # | Chỗ | Dấu |
| --- | --- | --- |
| 1 | Request ghi `waitlist_messages.status = not_delivered` | SR14. Không có request. Ca kiểm AC-03.2 cài sẵn trạng thái trên bản ghi. |
| 2 | Nhánh update đề xuất trả về không dòng, khi hai request cùng xử lý một đề xuất vừa qua hạn | SR04. Không mời người kế. Câu 409 bám `api.md`. |

Các Cần xác nhận số 1 đến số 4 của blueprint (AC-10.16 và người kế, hai khoảng chạm một đầu, câu khi suất đã qua giờ bắt đầu, câu trên vùng xem khi `closed`) không phát sinh rủi ro mới trong năm nhóm. Chúng vẫn là chỗ của blueprint. Lượt này không trả lời thay.
