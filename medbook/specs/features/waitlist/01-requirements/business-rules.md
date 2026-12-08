Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Quy tắc nghiệp vụ

> **Bước:** A1 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Xác nhận:** người dùng, 2026-12-08
> **Nguồn phần 1:** `context/boi-canh-chung/02-quy-tac-nghiep-vu.md` (HT-BR-01 … HT-BR-16)
> Phần 1 là luật hệ thống đang thực thi. Chức năng này không được phá các luật đó. Phần 2 chưa có, chờ nhật ký làm rõ.

Mã HT-GAP không nằm ở file này. Đó là lỗi, chỗ thiếu, hoặc tài liệu lệch (`08-khoang-trong.md`), được nhắc trong `business-problem.md` mục 10 và mục 12.

---

## 1. Quy tắc đang thực thi — không được phá

Mỗi mã dưới đây giữ nguyên nghĩa đã ghi trong hiện trạng. Cột “Chức năng này phải giữ” nói chỗ danh sách chờ đụng luật đó.

| Mã | Quy tắc đang thực thi | Chức năng này phải giữ |
| --- | --- | --- |
| **HT-BR-01** | Đăng nhập demo bằng email và mật khẩu. Email được cắt khoảng trắng, không phân biệt hoa thường. Thiếu email hoặc mật khẩu thì 400. Sai thì 401. Không đăng nhập chỉ bằng mã người dùng. Kết quả không chứa mật khẩu. | Bệnh nhân và nhân viên vẫn vào hệ thống bằng cửa này. |
| **HT-BR-02** | Mọi endpoint, trừ kiểm tra sức khỏe, danh sách tài khoản demo và đăng nhập demo, đòi header `X-Demo-User-Id`. Thiếu header, header không đọc ra số, hoặc không có người dùng đó thì 401. | Mọi thao tác ngoài đăng nhập vẫn đi qua cửa này. |
| **HT-BR-03** | Bệnh nhân và nhân viên đều xem được chuyên khoa, bác sĩ, giờ trống. Bệnh nhân đặt lịch và xem lịch của mình. Nhân viên xem mọi lịch, xác nhận, xem slot quản lý, thêm và sửa slot. Bệnh nhân hủy lịch của mình; nhân viên hủy mọi lịch. Sai vai trò thì 403. Quyền hủy nằm trong service. | Ma trận quyền trên các việc hiện có giữ nguyên. |
| **HT-BR-04** | Danh sách tài khoản demo và thông tin người dùng hiện tại chỉ gồm mã, tên, email, vai trò, mã hồ sơ bệnh nhân. Không có mật khẩu. | Các API tài khoản này không lộ mật khẩu. |
| **HT-BR-05** | Chỉ đặt được slot còn trống. Không thấy slot thì 404 “Không tìm thấy khung giờ”. Slot đã đặt thì 409 “Khung giờ đã được đặt”. Thiếu `slotId` thì 400. | Đường đặt lịch hiện có giữ nguyên điều kiện và các mã lỗi này. |
| **HT-BR-06** | Đặt thành công tạo lịch ở trạng thái đã đặt (chờ xác nhận) và chuyển slot sang đã đặt, trong cùng một giao dịch. Hình thức là online khi bệnh nhân chọn online; mọi giá trị khác thành trực tiếp. Lịch thuộc bệnh nhân đang đăng nhập. | Kết quả của một lần đặt lịch hiện có giữ nguyên. Ý “chấp nhận đề xuất” chưa có luật riêng (xem phần 2). |
| **HT-BR-07** | Một slot chỉ có một lịch đang hoạt động. Đang hoạt động gồm đã đặt và đã xác nhận. Khóa dòng slot khi đặt, và chỉ mục duy nhất từng phần ở cơ sở dữ liệu. Lịch đã hủy không chiếm slot, nên slot đặt lại được sau khi hủy. | Luật một slot một lịch đang hoạt động vẫn giữ nguyên. Khóa dòng và chỉ mục duy nhất từng phần vẫn là cách luật này đang được giữ. |
| **HT-BR-08** | Hai yêu cầu đặt cùng một slot cùng lúc: một lần thành công (201), một lần bị từ chối (409), không lỗi hệ thống. | Đường đặt lịch đồng thời hiện có giữ kết quả này. Tình huống hai người chấp nhận cùng một đề xuất chưa có luật ở phần 2. |
| **HT-BR-09** | Hủy: không thấy lịch thì 404. Bệnh nhân chỉ hủy lịch của mình; lịch người khác thì 403. Nhân viên hủy mọi lịch. Lịch đã hủy thì 409, và đã hủy là trạng thái cuối. Thành công thì lịch đã hủy và slot còn trống, trong cùng một giao dịch. Cả lịch đã đặt và lịch đã xác nhận đều hủy được. | Ví dụ “bệnh nhân hủy lịch” trong yêu cầu thô đi qua luật này. Điều kiện hủy, trạng thái cuối, và việc slot về còn trống giữ nguyên. Việc hủy lịch đã xác nhận có kích hoạt danh sách chờ hay không chưa phải luật mới. |
| **HT-BR-10** | Chỉ nhân viên xác nhận. Chỉ chuyển được từ đã đặt sang đã xác nhận. Đã xác nhận, đã hủy, hoặc không tồn tại thì 409 “Chỉ xác nhận được lịch đang chờ xác nhận”. | Đường xác nhận hiện có giữ nguyên điều kiện và mã lỗi. |
| **HT-BR-11** | Bệnh nhân chỉ thấy lịch của mình, mới nhất trước. Nhân viên thấy mọi lịch, lọc theo ngày, kèm tên và số điện thoại bệnh nhân. | Hai cách xem lịch này giữ nguyên trên các API hiện có. |
| **HT-BR-12** | Danh sách giờ trống dành cho bệnh nhân chỉ gồm slot còn trống, ngày từ hôm nay trở đi, sắp theo ngày, giờ, tên bác sĩ. | Danh sách giờ trống hiện có giữ bộ lọc này. |
| **HT-BR-13** | Tìm bác sĩ theo chuyên khoa (khớp chính xác) và/hoặc theo tên (chứa chuỗi, không phân biệt hoa thường). Mỗi bác sĩ kèm số giờ trống từ hôm nay. Không khớp thì danh sách rỗng. | Cách tìm bác sĩ và cách đếm giờ trống trên API hiện có giữ nguyên. |
| **HT-BR-14** | Thêm slot bắt buộc có bác sĩ, ngày, giờ bắt đầu, giờ kết thúc. Thiếu trường thì 400. Slot mới luôn còn trống. | Đường thêm slot hiện có giữ các điều kiện này. Slot mới có được đưa vào danh sách chờ hay không chưa phải luật mới. |
| **HT-BR-15** | Nhân viên sửa giờ bắt đầu, giờ kết thúc, trạng thái. Trạng thái chỉ được còn trống hoặc đã đặt. Không được mở lại slot đang có lịch hoạt động (409); muốn giải phóng thì hủy lịch. Không thấy slot thì 404. | Đường sửa slot hiện có giữ các điều kiện này, gồm việc không mở lại slot đang có lịch hoạt động. |
| **HT-BR-16** | Nhân viên đặt một slot còn trống sang đã đặt mà không tạo lịch hẹn, để chặn giờ. Bệnh nhân không đặt được slot đó. | Slot bị chặn vẫn không phải slot còn trống. Việc mở lại slot đã chặn có kích hoạt danh sách chờ hay không chưa phải luật mới. |

Quy ước phản hồi của các luật trên giữ nguyên: thành công bọc trong `data`, tạo mới trả 201, lỗi trả `error` bằng tiếng Việt.

---

## 2. Quy tắc mới của chức năng

Chưa có.

Quy tắc mới của Quản lý linh hoạt danh sách chờ chưa được viết. Phần này chờ nhật ký làm rõ. Chưa có tiêu chí chọn, thứ tự ưu tiên, số phút, kênh thông báo, hay kết quả của từ chối, quá hạn và trùng lịch.
