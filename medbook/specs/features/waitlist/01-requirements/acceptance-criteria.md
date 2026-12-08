Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Tiêu chí chấp nhận

> **Bước:** A4 · **Chức năng:** waitlist · **Ngày:** 2026-12-08
> **Xác nhận:** người dùng, 2026-12-08
> **Nguồn:** `user-stories.md` US-01 … US-16, `business-rules.md` phần 1 (HT-BR-01 … HT-BR-16), `clarification-log.md` Q01–Q57 đều `Answered`
> Phần 2 `business-rules.md` còn trống. Không có dòng `Status = Open`, nên không có Then «chưa thể chốt».
> Giả định ở `business-problem.md` không dùng làm kết quả. Sáu mã BR trong tài liệu khoảng trống không dùng (Q47).

Mỗi tiêu chí kiểm một việc nhìn thấy được. Given không nói ngược lại thì người thao tác đã đăng nhập đúng vai (HT-BR-01, HT-BR-02). Giờ của hạn và của suất là giờ Việt Nam (UTC+7).

Bốn tình huống nhật ký đã chốt nằm ở story gặp tình huống đó:

| Tình huống | Tiêu chí |
| --- | --- |
| Từ chối | AC-05.1, AC-05.3, AC-05.4, AC-10.6, AC-12.2, AC-12.6 |
| Không phản hồi | AC-10.5, AC-16.3 |
| Điều kiện không còn đúng | AC-04.4, AC-05.4, AC-12.5 |
| Dữ liệu không hợp lệ | AC-01.4, AC-04.6, AC-04.7, AC-06.3, AC-10.10, AC-10.11, AC-10.12, AC-10.13, AC-12.4 |

Ba tình huống trên thẻ feature: hai người cùng chấp nhận (AC-04.5), tin không tới mà hạn vẫn chạy (AC-03.2, AC-16.1, AC-16.2), chấp nhận sau hết hạn (AC-04.3, AC-12.3).

---

## US-01 — Bệnh nhân tự đăng ký chờ một đích

Bản đầu: có. Là bệnh nhân, tự đăng ký chờ một bác sĩ hoặc một chuyên khoa.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-01.1 | Đường chính | Bệnh nhân đã đăng nhập. Bác sĩ có thật. Bệnh nhân chưa có dòng chờ còn hiệu lực cho đúng bác sĩ đó. | Bệnh nhân tự đăng ký chờ đúng bác sĩ đó, và không ghi chuyên khoa trên cùng dòng. | Tạo một dòng chờ của đúng bệnh nhân đang đăng nhập, đích chỉ là bác sĩ đó. Mức là Thường. Mốc bắt đầu chờ là lúc dòng được ghi nhận. | Q04, Q05, Q06, Q09, Q11 |
| AC-01.2 | Đường khác | Bệnh nhân đã đăng nhập. Chuyên khoa có thật. Chưa có dòng chờ còn hiệu lực cho đúng chuyên khoa đó. | Bệnh nhân tự đăng ký chờ chuyên khoa đó, nhận bác sĩ nào trong khoa cũng được, và không ghi một bác sĩ trên cùng dòng. | Tạo một dòng chờ, đích chỉ là chuyên khoa đó. Mức là Thường. Mốc bắt đầu chờ là lúc dòng được ghi nhận. | Q04, Q06, Q09, Q11 |
| AC-01.3 | Đường khác | Bệnh nhân đã gỡ dòng chờ một đích. Đích đó có thật. | Bệnh nhân đăng ký lại đúng đích đó. | Tạo dòng mới. Mốc bắt đầu chờ là lần ghi mới, không giữ mốc của dòng đã gỡ. | Q07, Q11 |
| AC-01.4 | Ngoại lệ | Bệnh nhân đã đăng nhập. | Bệnh nhân gửi đăng ký thiếu bệnh nhân, thiếu đích, ghi cả bác sĩ lẫn chuyên khoa trên cùng một dòng, hoặc đích không có thật. | Không tạo dòng. Người đang thao tác nhận biết thiếu hoặc sai cái gì. | Q06 |
| AC-01.5 | Ngoại lệ | Bệnh nhân đang còn dòng chờ một đích. | Bệnh nhân đăng ký thêm lần nữa cho đúng đích còn dòng đó. | Lần ghi sau bị từ chối. Dòng cũ giữ nguyên. Mốc bắt đầu chờ không đổi. | Q07 |
| AC-01.6 | Ngoại lệ | Bệnh nhân đã đăng nhập. Một bệnh nhân khác có thật. | Bệnh nhân đăng ký dòng chờ cho bệnh nhân kia. | Không tạo dòng cho bệnh nhân kia. Dòng chờ hiện có không đổi. Người thao tác nhận là không đủ quyền. | Q05 |

## US-02 — Bệnh nhân gỡ dòng chờ của mình

Bản đầu: có. Bệnh nhân thôi được xét cho một đích.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-02.1 | Đường chính | Bệnh nhân đã đăng nhập và đang có dòng chờ một đích do mình đứng. | Bệnh nhân gỡ đúng dòng đó. | Dòng đó không còn. Lần chọn sau cho đích đó không còn xét bệnh nhân này từ dòng đã gỡ. | Q04, Q05 |
| AC-02.2 | Đường khác | Bệnh nhân đang có hai dòng chờ, hai đích khác nhau. | Bệnh nhân gỡ một dòng. | Chỉ dòng được gỡ biến mất. Dòng đích kia còn nguyên, giữ mốc bắt đầu chờ của dòng đó. | Q05, Q07 |
| AC-02.3 | Ngoại lệ | Có dòng chờ của bệnh nhân khác. | Bệnh nhân gỡ dòng của bệnh nhân kia. | Dòng không đổi. Người thao tác nhận là không đủ quyền. | Q05 |

## US-03 — Bệnh nhân xem dòng chờ và đề xuất của mình

Bản đầu: có. Bệnh nhân thấy đích đang chờ, đề xuất đang mở kèm hạn, và kết cục đề xuất đã kết thúc.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-03.1 | Đường chính | Bệnh nhân đã đăng nhập. Có dòng chờ của mình và một đề xuất đang mở của mình. Đề xuất có đủ tên bệnh nhân, tên bác sĩ, chuyên khoa, ngày khám, giờ bắt đầu, giờ kết thúc, hình thức khám, và thời điểm hết hạn. | Bệnh nhân xem chỗ của mình trong MedBook. | Bệnh nhân thấy đích đang chờ, thấy đề xuất đang mở, và thấy thời điểm hết hạn. Bệnh nhân không thấy dòng chờ hay đề xuất của người khác. | Q08, Q15, Q36 |
| AC-03.2 | Đường khác | Đề xuất của bệnh nhân còn trong hạn. Tin gửi không tới. | Bệnh nhân đăng nhập và mở chỗ của mình. | Bệnh nhân vẫn thấy đề xuất và thời điểm hết hạn đã ghi. Hạn không đổi vì tin chưa tới. Bệnh nhân không có tin riêng về việc gửi lỗi. | Q34, Q36 |
| AC-03.3 | Đường khác | Bệnh nhân có đề xuất đã kết thúc: đã chấp nhận, đã từ chối, quá hạn, hoặc đã thu hồi. | Bệnh nhân xem chỗ của mình. | Bệnh nhân thấy đề xuất đó đã kết thúc và thấy đúng kết cục của việc đã xảy ra. Đề xuất đã thu hồi không còn là đề xuất đang mở, và kết cục không hiện là từ chối. | Q20, Q21, Q22, Q25, Q36 |
| AC-03.4 | Ngoại lệ | Người dùng chưa đăng nhập. | Người đó mở chỗ xem dòng chờ hoặc đề xuất. | Không xem được. Kết quả theo cửa thiếu người dùng hợp lệ. | Q08, HT-BR-02 |
| AC-03.5 | Ngoại lệ | Bệnh nhân đã đăng nhập. Bệnh nhân khác có dòng chờ và đề xuất. | Bệnh nhân xem dữ liệu của bệnh nhân kia. | Không thấy dòng chờ và không thấy đề xuất của người kia. Dữ liệu người kia không đổi. | Q08 |

## US-04 — Bệnh nhân chấp nhận đề xuất trong hạn

Bản đầu: có. Suất đang mời thành lịch đã đặt, chờ nhân viên xác nhận, đúng hình thức trên đề xuất; dòng chờ đúng đích được gỡ.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-04.1 | Đường chính | Bệnh nhân có đề xuất của mình, hình thức trực tiếp, còn trong hạn. Bệnh nhân còn dòng chờ đúng đích của suất đó và còn một dòng chờ đích khác. Bệnh nhân có một lịch khác không trùng giờ với suất này. Suất chưa có lịch đang hoạt động. | Bệnh nhân chấp nhận đề xuất. | Đề xuất thành đã chấp nhận. Tạo một lịch mới của đúng bệnh nhân đó, trạng thái đã đặt, đang chờ nhân viên xác nhận, hình thức trực tiếp như trên đề xuất. Bệnh nhân không đổi hình thức lúc nhận. Suất chuyển sang đã đặt. Gỡ dòng chờ đúng đích vừa được đáp. Dòng đích khác còn. Lịch không trùng giờ giữ nguyên, không bị dời. Bệnh nhân thấy đúng một tin: lịch đã đặt chờ xác nhận. Nhân viên thấy đúng một tin: lịch mới. Bác sĩ không nhận tin. | Q15, Q20, Q36, Q37, Q39, Q45, Q50, Q54, HT-BR-10 |
| AC-04.2 | Đường khác | Đề xuất của bệnh nhân có hình thức online. Thời điểm hiện tại đúng bằng thời điểm hết hạn ghi trên đề xuất. Các điều kiện còn lại của AC-04.1 vẫn đúng. | Bệnh nhân chấp nhận tại đúng thời điểm hết hạn. | Vẫn tính là trong hạn và có cùng kết quả chấp nhận như AC-04.1, với hình thức lịch là online. | Q16, Q20, Q22 |
| AC-04.3 | Ngoại lệ | Đề xuất của bệnh nhân đã qua thời điểm hết hạn và đang là quá hạn. Một người khác đang có đề xuất sau đó, còn trong hạn. | Bệnh nhân chấp nhận. | Không nhận. Đề xuất của người chấp nhận muộn giữ là quá hạn. Không tạo lịch. Suất không dành cho họ. Đề xuất của người đang được xét sau, nếu còn trong hạn, giữ nguyên. Người chấp nhận muộn nhận là đã hết hạn. | Q23 |
| AC-04.4 | Ngoại lệ | Bệnh nhân còn đề xuất đang mở. Lúc họ chấp nhận, họ không còn trong danh sách chờ, hoặc đã có lịch khác trùng khoảng giờ với suất, hoặc suất không còn dành cho đề xuất này. | Bệnh nhân chấp nhận. | Không nhận chấp nhận. Không tạo lịch. Không đổi lịch đang có. Đề xuất đóng. Suất nếu vẫn trống thì mời người tiếp. Luồng đặt lịch thường không bị thêm luật cấm trùng giờ. | Q30, Q31, Q35, Q45, Q50, Q53 |
| AC-04.5 | Ngoại lệ | Suất chưa có lịch đang hoạt động. Hai bệnh nhân cùng có đề xuất cho suất đó. | Cả hai chấp nhận. Một người được ghi nhận trước người kia. Không khoanh bằng số giây. | Người được ghi nhận trước có lịch đã đặt, chờ nhân viên xác nhận, hình thức đúng đề xuất, và dòng chờ đúng đích của người đó được gỡ. Người kia nhận là suất đã có người nhận, đề xuất của người kia đóng, không có lịch. Suất chỉ có một lịch đang hoạt động. | Q20, Q33, HT-BR-07 |
| AC-04.6 | Ngoại lệ | Bệnh nhân có đề xuất đang chờ, còn trong hạn. | Bệnh nhân gửi phản hồi thiếu lựa chọn, hoặc gửi một lựa chọn không phải chấp nhận và không phải từ chối. | Đề xuất không đổi, vẫn đang chờ. Người gửi nhận là phản hồi không hợp lệ. Không suy ra thành chấp nhận hay từ chối. Không tạo lịch. | Q19 |
| AC-04.7 | Ngoại lệ | Có đề xuất đang chờ. Đề xuất trỏ tới slot, bác sĩ, chuyên khoa hoặc bệnh nhân không có thật, hoặc slot không còn trống. | Người được phép gửi chấp nhận. | Không tạo lịch. Đề xuất đóng là không còn hiệu lực. Không mời thêm khi slot không còn trống. | Q28 |
| AC-04.8 | Ngoại lệ | Người được đề xuất đang có lịch đang hoạt động ở đúng slot của đề xuất. Đề xuất đã tồn tại. | Người đó chấp nhận. | Đóng đề xuất. Không tạo lịch thứ hai. Lịch đang có của họ trên suất đó giữ nguyên. | Q32, HT-BR-07 |
| AC-04.9 | Ngoại lệ | Có đề xuất đang chờ của một bệnh nhân. | Người không phải bệnh nhân đó và không phải nhân viên gửi chấp nhận. Hoặc người chưa đăng nhập gửi chấp nhận. | Đề xuất không đổi. Không tạo lịch. Người không đủ quyền nhận là không đủ quyền. Người chưa đăng nhập nhận kết quả thiếu người dùng hợp lệ. | Q18, HT-BR-02 |

## US-05 — Bệnh nhân từ chối đề xuất trong hạn

Bản đầu: có. Nhường suất này, vẫn chờ suất khác, suất vừa từ chối không mời lại người đó.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-05.1 | Đường chính | Bệnh nhân có đề xuất của mình, còn trong hạn, vẫn còn dòng chờ đúng đích. Suất còn trống để mời tiếp. Còn một người phù hợp kế tiếp theo thứ tự đã chốt, người đó chưa từ chối và chưa quá hạn với suất này. | Bệnh nhân từ chối. Không gửi lý do. | Đề xuất thành đã từ chối. Không cần lý do. Dòng chờ vẫn còn. Người đó được xét suất khác và không được xét lại đúng suất này. Người tiếp theo được mời là người phù hợp kế tiếp, trừ người đã từ chối hoặc đã quá hạn với chính suất này. Bệnh nhân thấy đúng một tin: đề xuất đã kết thúc và kết cục đã từ chối. Nhân viên thấy đúng một tin: đã sang ai. Bác sĩ không nhận tin. Không tạo lịch. | Q13, Q21, Q36, Q37, Q39 |
| AC-05.2 | Đường khác | Đề xuất của bệnh nhân chưa có chấp nhận hay từ chối. Thời điểm hiện tại đúng bằng thời điểm hết hạn. | Bệnh nhân từ chối tại đúng thời điểm hết hạn. | Vẫn là từ chối trong hạn, cùng kết quả AC-05.1. Không thành quá hạn. | Q21, Q22 |
| AC-05.3 | Ngoại lệ | Đề xuất không còn đang chờ. Một người khác đang được xét suất này. | Bệnh nhân từ chối đề xuất đã kết thúc đó. | Đề xuất không đổi. Suất không đổi. Không đụng người đang được xét. Người từ chối nhận là đề xuất đã kết thúc. | Q21 |
| AC-05.4 | Ngoại lệ | Bệnh nhân còn bấm được từ chối. Lúc từ chối, họ không còn trong danh sách chờ, hoặc đã có lịch trùng giờ, hoặc suất không còn dành cho đề xuất này. | Bệnh nhân từ chối. | Vẫn là từ chối. Không tạo lịch. Lịch đang có không đổi. Suất nếu còn trống thì mời người tiếp. Suất nếu không còn trống thì không mời thêm. | Q21, Q31, Q35, Q45, Q53 |

## US-06 — Nhân viên ghi giúp bệnh nhân vào danh sách chờ

Bản đầu: có. Người nhờ qua quầy được xét khi có suất đúng đích.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-06.1 | Đường chính | Nhân viên đã đăng nhập. Bệnh nhân có thật. Bác sĩ có thật. Bệnh nhân chưa có dòng chờ còn hiệu lực cho bác sĩ đó. | Nhân viên ghi giúp bệnh nhân chờ đúng bác sĩ đó, không ghi chuyên khoa trên cùng dòng. | Tạo một dòng chờ của đúng bệnh nhân, đích chỉ là bác sĩ đó. | Q04, Q05, Q06 |
| AC-06.2 | Đường khác | Nhân viên đã đăng nhập. Bệnh nhân có thật. Chuyên khoa có thật. Chưa có dòng chờ còn hiệu lực cho chuyên khoa đó. | Nhân viên ghi giúp bệnh nhân chờ chuyên khoa đó, không ghi bác sĩ trên cùng dòng. | Tạo một dòng chờ, đích chỉ là chuyên khoa đó. | Q04, Q06 |
| AC-06.3 | Ngoại lệ | Nhân viên đã đăng nhập. | Nhân viên gửi bản ghi thiếu bệnh nhân, thiếu đích, ghi cả hai đích, hoặc đích không có thật. | Không tạo dòng. Nhân viên nhận biết thiếu hoặc sai cái gì. | Q06 |
| AC-06.4 | Ngoại lệ | Bệnh nhân đang còn dòng chờ một đích. | Nhân viên ghi thêm lần nữa cho đúng bệnh nhân và đúng đích còn dòng. | Lần ghi sau bị từ chối. Dòng cũ giữ nguyên. Mốc bắt đầu chờ không đổi. | Q07 |
| AC-06.5 | Ngoại lệ | Có bệnh nhân và một đích có thật. | Người không phải nhân viên, và không phải chính bệnh nhân đó tự ghi, tạo dòng chờ. Hoặc người chưa đăng nhập tạo dòng. | Không tạo dòng. Dòng hiện có không đổi. Người không đủ quyền nhận là không đủ quyền. Người chưa đăng nhập nhận kết quả thiếu người dùng hợp lệ. | Q05, HT-BR-02 |

## US-07 — Nhân viên gỡ bất kỳ dòng chờ

Bản đầu: có. Dòng đã gỡ thôi được xét.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-07.1 | Đường chính | Nhân viên đã đăng nhập. Có một dòng chờ đang còn. | Nhân viên gỡ dòng đó. | Dòng không còn. Lần chọn sau cho đích đó không còn xét người này từ dòng đã gỡ. | Q05 |
| AC-07.2 | Đường khác | Một bệnh nhân có hai dòng chờ, hai đích khác nhau, trong đó có dòng do bệnh nhân tự đăng ký. | Nhân viên gỡ một trong hai dòng. | Chỉ dòng được gỡ biến mất. Dòng kia còn, giữ mốc bắt đầu chờ của dòng đó. | Q05, Q07 |
| AC-07.3 | Ngoại lệ | Có một dòng chờ. | Người không phải nhân viên gỡ một dòng không phải dòng của chính họ. | Dòng không đổi. Người thao tác nhận là không đủ quyền. | Q05 |

## US-08 — Nhân viên gán hoặc đổi mức ưu tiên

Bản đầu: có. Khẩn và Ưu tiên được xét trước Thường khi cùng khớp đích.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-08.1 | Đường chính | Một dòng chờ đang Thường, khớp một bác sĩ. Cùng đích còn một dòng Ưu tiên và một dòng Thường khác. Suất của bác sĩ đó còn ít nhất 30 phút trước giờ bắt đầu. | Nhân viên gán Khẩn cho dòng đang Thường. Sau đó lịch đang hiệu lực trên suất đó bị hủy. | Dòng lưu mức Khẩn. Đề xuất đầu tiên của suất thuộc về dòng Khẩn, trước dòng Ưu tiên và trước dòng Thường. | Q03, Q09, Q13 |
| AC-08.2 | Đường khác | Dòng đang Khẩn, cùng đích còn dòng Ưu tiên và dòng Thường. Suất còn ít nhất 30 phút. | Nhân viên đổi dòng Khẩn xuống Thường. Sau đó lịch đang hiệu lực trên suất khớp bị hủy. | Dòng lưu mức Thường. Lần chọn này xét Khẩn trước, rồi Ưu tiên, rồi Thường. Dòng vừa đổi không còn được xét như Khẩn. | Q09, Q13 |
| AC-08.3 | Ngoại lệ | Bệnh nhân có dòng chờ mức Thường. | Bệnh nhân tự đặt mức Khẩn hoặc Ưu tiên cho dòng đó. | Mức không thành Khẩn và không thành Ưu tiên. Dòng tự đăng ký vẫn là Thường khi chưa có nhân viên gán mức khác. | Q09 |

## US-09 — Nhân viên xem mọi dòng chờ và mọi đề xuất

Bản đầu: có. Quầy thấy ai đang chờ và từng suất đang mời ai.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-09.1 | Đường chính | Nhân viên đã đăng nhập. Có nhiều dòng chờ của nhiều bệnh nhân và nhiều đề xuất, gồm đề xuất đang chờ. | Nhân viên xem danh sách chờ và đề xuất. | Nhân viên thấy mọi dòng chờ và mọi đề xuất, gồm người đang được mời trên từng suất. | Q08, Q36 |
| AC-09.2 | Đường khác | Có đề xuất đã chấp nhận, đã từ chối, quá hạn, hoặc đã thu hồi. | Nhân viên xem các đề xuất đó. | Nhân viên thấy kết cục đúng việc đã xảy ra: lịch mới khi đã chấp nhận, đã sang ai khi từ chối hoặc quá hạn, đã dừng khi thu hồi. | Q20, Q21, Q22, Q25, Q36 |
| AC-09.3 | Ngoại lệ | Người dùng chưa đăng nhập. | Người đó xem toàn bộ danh sách chờ hoặc toàn bộ đề xuất. | Không xem được. Kết quả theo cửa thiếu người dùng hợp lệ. | Q08, HT-BR-02 |
| AC-09.4 | Ngoại lệ | Bệnh nhân đã đăng nhập. Tồn tại dòng chờ và đề xuất của bệnh nhân khác. | Bệnh nhân xem toàn bộ danh sách. | Bệnh nhân không thấy dòng và đề xuất của người khác. | Q08 |

## US-10 — Mời lần lượt khi hủy lịch đang hiệu lực

Bản đầu: có. Suất hủy, còn đủ 30 phút, được mời đúng một người theo thứ tự đã chốt; từ chối hoặc quá hạn thì sang người kế; suất của đề xuất chưa kết thúc không đặt theo luồng thường.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-10.1 | Đường chính | Lịch đã đặt, đang hiệu lực, hình thức trực tiếp, của một bệnh nhân. Suất còn ít nhất 30 phút trước giờ bắt đầu theo giờ Việt Nam. Hai dòng chờ đúng bác sĩ của suất: một Khẩn, một Thường đã chờ nhiều phút hơn. Cả hai không trùng giờ, không đang giữ đề xuất khác. | Bệnh nhân hủy lịch của mình, hoặc nhân viên hủy lịch đó, và lần hủy thành công. | Lịch thành đã hủy. Không cần nhân viên bấm để chọn người. Đúng một đề xuất đầu tiên được tạo cho dòng Khẩn, không tạo cùng lúc cho dòng Thường. Đề xuất có tên bệnh nhân, tên bác sĩ, chuyên khoa, ngày khám, giờ bắt đầu, giờ kết thúc, hình thức trực tiếp của lịch vừa hủy, và thời điểm hết hạn. Hạn là 15 phút kể từ lúc đề xuất được tạo. Dòng chờ của người được mời chưa bị gỡ. Suất không hiện là giờ trống và không đặt được theo luồng đặt lịch thường. Bệnh nhân được mời thấy đúng một tin đủ nội dung đề xuất. Nhân viên thấy đúng một tin đã mời ai. Bệnh nhân khác không nhận tin mời. Bác sĩ không nhận tin. Không gửi SMS, không gửi email. | Q01, Q03, Q09, Q12, Q13, Q15, Q17, Q27, Q36, Q37, Q39, Q42, Q46, HT-BR-09 |
| AC-10.2 | Đường khác | Cùng dữ liệu ứng viên và cùng mốc 30 phút như AC-10.1, nhưng lịch đang hiệu lực đã được xác nhận và hình thức là online. | Bệnh nhân hoặc nhân viên hủy lịch đã xác nhận đó. | Cùng cách chọn và cùng một đề xuất đầu tiên cho dòng Khẩn. Hình thức trên đề xuất là online của lịch vừa hủy. Hủy lịch đã xác nhận không bị tách khỏi tập kích hoạt. | Q02, Q15, Q46, HT-BR-09 |
| AC-10.3 | Đường khác | Suất của bác sĩ A thuộc chuyên khoa K, còn ít nhất 30 phút. Dòng 1 chờ bác sĩ A. Dòng 2 chờ chuyên khoa K. Dòng 3 chờ bác sĩ B. Dòng 4 chờ chuyên khoa khác. Không ai trùng giờ hay đang giữ đề xuất khác. | Một lịch đang hiệu lực trên suất bị hủy. | Chỉ dòng 1 và dòng 2 nằm trong tập được xét. Dòng 3 và dòng 4 không nằm trong tập. Người được mời là người đứng trước giữa dòng 1 và dòng 2 theo Khẩn, rồi Ưu tiên, rồi Thường, rồi số phút chờ, rồi thời điểm ghi nhận, rồi mã bệnh nhân. | Q12, Q13 |
| AC-10.4 | Đường khác | Hai dòng cùng khớp đích, cùng mức. Người A đã chờ 3 phút 10 giây, tính làm tròn xuống là 3 phút, và được ghi nhận muộn hơn. Người B đã chờ 2 phút 50 giây, tính làm tròn xuống là 2 phút, và được ghi nhận sớm hơn. Suất còn ít nhất 30 phút. | Lịch đang hiệu lực trên suất bị hủy. | Người A được mời trước người B. Thứ tự sau khi đã khớp đích là Khẩn, rồi Ưu tiên, rồi Thường, rồi số phút làm tròn xuống, rồi thời điểm ghi nhận sớm hơn, rồi mã bệnh nhân nhỏ hơn. Chênh dưới một phút thì coi bằng nhau. Không dùng điểm số riêng. | Q11, Q13, Q39, Q45 |
| AC-10.5 | Ngoại lệ | Một đề xuất đang chờ, chưa có chấp nhận hoặc từ chối hợp lệ. Còn một người phù hợp kế tiếp, chưa từ chối và chưa quá hạn với suất này, và lần gửi cho người đó vẫn còn ít nhất 30 phút. | Thời điểm hiện tại theo giờ Việt Nam qua thời điểm hết hạn ghi trên đề xuất. Việc so thời điểm là điều kiện nghiệp vụ, không phải một bộ đếm nền đang có sẵn. | Đề xuất thành quá hạn. Dòng chờ của người im lặng vẫn còn. Người đó không được xét lại đúng suất này. Mời người tiếp theo cùng cách như từ chối. Hạn của đề xuất mới tính từ lúc đề xuất mới được tạo. Bệnh nhân của đề xuất quá hạn thấy đúng một tin đã kết thúc với kết cục quá hạn. Nhân viên thấy đã sang ai. | Q17, Q21, Q22, Q36, Q39, Q44 |
| AC-10.6 | Ngoại lệ | Người đang giữ đề xuất từ chối trong hạn. Còn người phù hợp kế tiếp, chưa từ chối và chưa quá hạn với suất này. Lần gửi kế vẫn còn ít nhất 30 phút. | Từ chối được ghi nhận. | Người đã từ chối không được mời lại đúng suất này. Dòng chờ của họ vẫn còn. Người kế theo thứ tự đã chốt nhận đề xuất mới, hạn 15 phút từ lúc đề xuất mới được tạo. | Q13, Q17, Q21 |
| AC-10.7 | Ngoại lệ | Sắp tới lượt gửi một đề xuất, lần đầu hoặc lần sang người kế. Suất có ngày trong quá khứ, hoặc đã qua giờ bắt đầu, hoặc còn dưới 30 phút trước giờ bắt đầu. | Hệ thống định gửi đề xuất. | Không gửi lượt đó. Không tạo đề xuất. Suất để trống cho người đặt thường. Danh sách giờ trống hiện có vẫn chỉ lấy slot còn trống, ngày từ hôm nay trở đi. | Q03, Q17, HT-BR-12 |
| AC-10.8 | Ngoại lệ | Một lịch không hủy thành công: không thấy lịch, lịch đã hủy, hoặc bệnh nhân hủy lịch của người khác. | Người đó gửi lệnh hủy. | Lịch không sang trạng thái hủy mới. Không chọn người chờ. Không tạo đề xuất. Kết quả hủy giữ 404 khi không thấy lịch, 409 khi lịch đã hủy, 403 khi bệnh nhân hủy lịch người khác. | Q01, HT-BR-09 |
| AC-10.9 | Ngoại lệ | Nhân viên thêm một slot mới, hoặc mở lại một slot đang chặn. Slot mới còn trống. Slot vừa mở chặn không có lịch đang hoạt động. | Việc thêm hoặc việc mở chặn hoàn tất. | Không chọn người trong danh sách chờ. Không gửi đề xuất. Giờ đó để người đặt thường. Slot mới vẫn là slot còn trống theo luật thêm slot. | Q01, Q25, HT-BR-14, HT-BR-16 |
| AC-10.10 | Ngoại lệ | Lịch đang hiệu lực bị hủy. Hình thức của lịch vừa hủy không phải trực tiếp và không phải online. Suất còn ít nhất 30 phút. | Hệ thống định gửi đề xuất. | Không gửi đề xuất. Không tạo lịch. Suất để trống. Nhân viên thấy là hình thức không hợp lệ. Hình thức không bị sửa thành trực tiếp. Bệnh nhân không nhận tin. | Q16 |
| AC-10.11 | Ngoại lệ | Suất có giờ kết thúc trước giờ bắt đầu, hoặc chồng giờ với slot khác của cùng bác sĩ. Có người đang chờ khớp đích. | Một lịch trên suất đó bị hủy, hoặc hệ thống định đưa suất vào chọn người. | Không đưa vào chọn người. Không gửi đề xuất. Nhân viên thấy suất không hợp lệ vì giờ ngược hoặc chồng giờ. Danh sách chờ không đổi. Người bệnh không nhận tin. | Q29 |
| AC-10.12 | Ngoại lệ | Một dòng chờ khớp đích nhưng mức không thuộc Khẩn, Ưu tiên, Thường. Còn ít nhất một dòng hợp lệ khác cùng khớp. Suất còn ít nhất 30 phút. | Lịch đang hiệu lực bị hủy và tới lần chọn người. | Dòng lỗi bị bỏ qua trong lần chọn này và vẫn nằm trong danh sách để nhân viên sửa. Lần chọn không dừng. Người hợp lệ kế tiếp được xét. | Q10 |
| AC-10.13 | Ngoại lệ | Lúc chọn người, slot, bác sĩ, chuyên khoa hoặc bệnh nhân không có thật, hoặc slot không còn trống để giữ cho đề xuất. | Hệ thống định chọn người. | Không chọn ai. Không tạo đề xuất. Nhân viên thấy lý do. | Q28 |
| AC-10.14 | Ngoại lệ | Người đứng đầu theo thứ tự đang có lịch khác trùng khoảng giờ với suất. Còn người hợp lệ kế tiếp. Suất còn ít nhất 30 phút. | Lịch đang hiệu lực trên suất bị hủy. | Không mời người trùng giờ. Xét người kế. Không dời lịch cũ. Luồng đặt lịch thường không bị thêm luật cấm trùng giờ. | Q30, Q31, Q45, Q53 |
| AC-10.15 | Ngoại lệ | Người đứng đầu đang còn một đề xuất chưa kết thúc của suất khác. Còn người hợp lệ kế tiếp. | Một suất mới chọn tới người đó. | Bỏ qua họ và xét người kế. Đề xuất cũ giữ nguyên đến khi họ trả lời, hết hạn, hoặc bị thu hồi. Họ không có hai đề xuất chưa kết thúc. | Q26 |
| AC-10.16 | Ngoại lệ | Người được xét đang có lịch đang hoạt động ở đúng slot vừa được đưa vào chọn. | Hệ thống định tạo đề xuất cho người đó. | Không tạo đề xuất mới. Lịch đang có của họ trên suất đó giữ nguyên. Không tạo lịch thứ hai. | Q32, HT-BR-07 |
| AC-10.17 | Ngoại lệ | Suất đang có đề xuất chưa kết thúc, nên không hiện là giờ trống. | Người khác vẫn đặt được suất đó theo luồng đặt lịch thường. | Đề xuất đang chờ kết thúc ngay. Không tạo thêm lịch cho người được mời. Người được mời nhận là khung giờ không còn. Không mời người chờ tiếp vì suất đã có chủ. | Q27 |
| AC-10.18 | Đường khác | Chỉ một dòng chờ khớp đích, và dòng đó không có mức. Suất còn ít nhất 30 phút. Người trên dòng không trùng giờ và không đang giữ đề xuất khác. | Lịch đang hiệu lực bị hủy và tới lần chọn người. | Dòng thiếu mức vẫn được xét, được coi là Thường, và nhận đề xuất. Lần chọn không dừng vì thiếu mức. | Q10 |

## US-11 — Nhân viên thấy suất dành cho người đặt thường

Bản đầu: có. Suất không có người phù hợp, hoặc đã xét hết mà không ai nhận.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-11.1 | Đường chính | Một lịch đang hiệu lực bị hủy và suất còn đủ điều kiện để xét. Danh sách chờ rỗng, hoặc không có dòng nào khớp đích. | Việc chọn người kết thúc vì không có người phù hợp. | Không gửi đề xuất. Suất giữ còn trống và người khác đặt bình thường được. Nhân viên thấy ghi chú ở suất đó: không có người chờ phù hợp. Bệnh nhân trong danh sách không nhận tin. Chỉ nhân viên thấy việc này. | Q14, Q36, HT-BR-05, HT-BR-12 |
| AC-11.2 | Đường khác | Suất đã được mời lần lượt. Mọi người trong tập đã từ chối hoặc quá hạn. Không còn chấp nhận nào đang có hiệu lực. | Hết người theo đúng điều kiện đã chốt. | Suất về còn trống và đặt thường được. Không tạo lịch. Nhân viên thấy là đã xét hết danh sách, không ai nhận. Những người đã từ chối hoặc quá hạn với suất này không nhận thêm đề xuất cho suất đó. Chỉ nhân viên thấy việc này. | Q24, Q36, HT-BR-05 |
| AC-11.3 | Ngoại lệ | Suất đang có đề xuất chưa kết thúc. | Nhân viên xem suất đó. | Suất không hiện là giờ trống và không đặt được theo luồng đặt lịch thường. Nhân viên không thấy ghi chú «không có người chờ phù hợp» và không thấy «đã xét hết danh sách, không ai nhận» cho suất đang mời. | Q27, Q14, Q24 |

## US-12 — Nhân viên trả lời thay khi bệnh nhân gọi quầy

Bản đầu: không. Kết quả giống bệnh nhân tự trả lời, và nhận ra là nhân viên trả lời thay. Không có bước kiểm tra cuộc gọi trong hệ thống.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-12.1 | Đường chính | Nhân viên đã đăng nhập. Bệnh nhân có đề xuất còn trong hạn, gồm cả đúng thời điểm hết hạn. Điều kiện đã dùng để chọn họ vẫn đúng. Suất chưa có lịch đang hoạt động. | Nhân viên chấp nhận thay bệnh nhân. | Kết quả giống bệnh nhân tự chấp nhận trong hạn: đề xuất đã chấp nhận, một lịch đã đặt chờ nhân viên xác nhận, hình thức đúng đề xuất, suất đã đặt, gỡ dòng chờ đúng đích, dòng đích khác nếu có vẫn còn. Người xem việc trả lời nhận ra là nhân viên trả lời thay. Bệnh nhân thấy đúng một tin lịch đã đặt chờ xác nhận. Nhân viên thấy đúng một tin lịch mới. | Q18, Q20, Q22, Q36, Q39 |
| AC-12.2 | Đường khác | Nhân viên đã đăng nhập. Đề xuất còn trong hạn. Còn người phù hợp kế tiếp và suất còn trống để mời tiếp. | Nhân viên từ chối thay. Không cần lý do. | Kết quả giống bệnh nhân tự từ chối: đề xuất đã từ chối, dòng chờ vẫn còn, không xét lại đúng suất này, người kế được mời. Người xem việc trả lời nhận ra là nhân viên trả lời thay. | Q18, Q21 |
| AC-12.3 | Ngoại lệ | Đề xuất đã qua hạn và đang là quá hạn. Người sau, nếu có, còn đề xuất trong hạn. | Nhân viên chấp nhận thay. | Không nhận. Đề xuất giữ là quá hạn. Không tạo lịch. Suất không dành cho bệnh nhân đó. Đề xuất của người đang được xét sau, nếu còn trong hạn, giữ nguyên. Kết quả ghi nhận là đã hết hạn, và vẫn nhận ra nhân viên là người gửi. | Q18, Q23 |
| AC-12.4 | Ngoại lệ | Đề xuất đang chờ. | Nhân viên hoặc bệnh nhân gửi phản hồi thiếu, hoặc không phải chấp nhận và không phải từ chối. | Đề xuất không đổi, vẫn đang chờ. Người gửi nhận là phản hồi không hợp lệ. Không suy ra thành chấp nhận hay từ chối. | Q19 |
| AC-12.5 | Ngoại lệ | Lúc nhân viên chấp nhận thay, bệnh nhân không còn trong danh sách chờ, hoặc đã có lịch trùng giờ, hoặc suất không còn dành cho đề xuất này. | Nhân viên chấp nhận thay. | Không nhận chấp nhận. Không tạo lịch. Không đổi lịch đang có. Đề xuất đóng. Suất nếu vẫn trống thì mời người tiếp. Việc trả lời vẫn nhận ra là của nhân viên. | Q18, Q31, Q35 |
| AC-12.6 | Ngoại lệ | Đề xuất không còn đang chờ. | Nhân viên từ chối thay. | Đề xuất không đổi. Suất không đổi. Không đụng người đang được xét. Kết quả là đề xuất đã kết thúc. | Q18, Q21 |
| AC-12.7 | Ngoại lệ | Có đề xuất đang chờ. | Người không phải nhân viên và không phải bệnh nhân của đề xuất gửi chấp nhận hoặc từ chối. | Đề xuất không đổi. Người gửi nhận là không đủ quyền. | Q18 |

## US-13 — Nhân viên chỉ một người hợp lệ để mời trước

Bản đầu: không. Trên suất đang mời, quầy chỉ một người còn hợp lệ và người đó được mời trước.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-13.1 | Đường chính | Suất đang trong chuỗi mời, còn ít nhất 30 phút. Thứ tự tự động sẽ chọn một người Khẩn. Nhân viên chọn một người Thường còn hợp lệ: đúng đích, không trùng giờ, không đang giữ đề xuất khác. Có người khác hợp lệ đứng sau người Thường. | Nhân viên chỉ người Thường đó để mời trước. | Người Thường nhận đề xuất của suất này trước người Khẩn và trước những người đứng sau. Đề xuất có đủ nội dung bắt buộc, hình thức của lịch vừa hủy, hạn 15 phút từ lúc đề xuất được tạo. Những người kia không nhận đề xuất ở lượt này trước người được chỉ. | Q15, Q17, Q25 |
| AC-13.2 | Đường khác | Suất của bác sĩ thuộc chuyên khoa K, đang trong chuỗi mời, còn ít nhất 30 phút. Người được chỉ đang chờ chuyên khoa K, không chờ riêng một bác sĩ khác, và đủ các điều kiện hợp lệ còn lại. Thứ tự tự động đang chọn một người khác. | Nhân viên chỉ người chờ chuyên khoa K. | Người đó được mời trước. Khớp đích chuyên khoa được tính là đúng đích. | Q12, Q25 |
| AC-13.3 | Ngoại lệ | Suất đang mời. Người được chỉ thiếu một điều kiện: sai đích, trùng giờ, đang giữ đề xuất khác, hoặc suất còn dưới 30 phút. | Nhân viên chỉ người đó. | Không gửi đề xuất cho người đó. Quầy nhận lý do đúng điều kiện không đạt. Đề xuất chưa kết thúc mà người đó đang giữ, nếu có, giữ nguyên. | Q25, Q26 |
| AC-13.4 | Ngoại lệ | Slot vừa được thêm mới, hoặc vừa được mở chặn, và không có chuỗi mời. | Nhân viên chỉ một người trên slot đó. | Không mở chuỗi mời. Không gửi đề xuất danh sách chờ. | Q01, Q25 |

## US-14 — Nhân viên bỏ qua người đang tới lượt

Bản đầu: không. Người đang tới lượt không nhận suất này; dòng chờ của họ vẫn còn; suất sang người sau.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-14.1 | Đường chính | Suất đang mời, còn ít nhất 30 phút. Một người đang tới lượt. Còn một người phù hợp kế tiếp, hợp lệ, chưa từ chối và chưa quá hạn với suất này. | Nhân viên bỏ qua người đang tới lượt. | Người đang tới lượt không nhận suất này. Dòng chờ của họ vẫn còn. Người phù hợp kế tiếp theo thứ tự đã chốt được mời. Hạn của đề xuất mới tính từ lúc đề xuất mới được tạo. | Q13, Q17, Q21, Q25 |
| AC-14.2 | Đường khác | Người vừa bị bỏ qua vẫn còn dòng chờ đúng đích. Một suất khác của đúng đích đó bị hủy, còn ít nhất 30 phút, và theo thứ tự đã chốt người đó là người được chọn. | Suất khác bị hủy sau lần bỏ qua. | Người bị bỏ qua vẫn được xét và được mời suất khác. Lần bỏ qua không gỡ dòng chờ. | Q01, Q13, Q25 |
| AC-14.3 | Ngoại lệ | Slot mới hoặc slot vừa mở chặn, không có người đang tới lượt trong chuỗi mời. | Nhân viên bỏ qua trên slot đó. | Không gửi đề xuất danh sách chờ. Không phát sinh lượt mời từ việc bỏ qua. | Q01, Q25 |

## US-15 — Nhân viên dừng chuỗi mời

Bản đầu: không. Thu hồi đề xuất đang chờ, không tính là từ chối, dòng chờ còn, suất về trống.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-15.1 | Đường chính | Suất đang mời và có đề xuất đang chờ. Bệnh nhân của đề xuất vẫn còn dòng chờ đúng đích. | Nhân viên dừng hẳn việc mời trên suất đó. | Đề xuất đang chờ bị thu hồi. Bệnh nhân thấy đề xuất không còn là đề xuất đang mở, thấy đã kết thúc, và kết cục không phải từ chối. Dòng chờ vẫn còn. Không gửi đề xuất cho người tiếp theo. Suất về trống. Nhân viên thấy đã dừng. Bác sĩ không nhận tin. | Q25, Q36, Q37 |
| AC-15.2 | Đường khác | Chuỗi vừa bị dừng. Suất đã về trống và không còn đề xuất chưa kết thúc. Ngày suất từ hôm nay trở đi và slot còn đặt được theo luật hiện có. Người bị thu hồi vẫn còn dòng chờ đúng đích. | Người đặt thường đặt suất đó. Đồng thời một suất khác khớp đích, còn đủ 30 phút, bị hủy và người này là người được chọn. | Suất đã dừng hiện là giờ trống và đặt được theo luồng đặt lịch thường. Người bị thu hồi vẫn được xét suất khác. | Q01, Q03, Q25, Q27, HT-BR-05, HT-BR-12 |
| AC-15.3 | Ngoại lệ | Đề xuất đang chờ, còn trong hạn, nhưng tin chưa tới bệnh nhân. | Nhân viên dừng chuỗi. | Vẫn thu hồi đề xuất đang chờ. Việc tin chưa tới không giữ đề xuất. Bệnh nhân thấy đề xuất không còn. Không tính là từ chối. Dòng chờ vẫn còn. Không chuyển lượt sang người khác. Suất về trống. | Q25, Q34 |

## US-16 — Tin chưa tới và gửi lại trong hạn đang chạy

Bản đầu: không. Hạn cũ tiếp tục chạy, lượt không sang người khác chỉ vì tin chưa tới.

| AC ID | Loại | Given | When | Then | Căn cứ |
| --- | --- | --- | --- | --- | --- |
| AC-16.1 | Đường chính | Một đề xuất vừa được tạo, còn trong hạn, chưa có chấp nhận hoặc từ chối hợp lệ. Tin gửi không tới. | Nhân viên xem đề xuất. Bệnh nhân đăng nhập và mở chỗ của mình. | Nhân viên thấy là tin chưa tới bệnh nhân. Đề xuất vẫn trong hạn và vẫn tính giờ. Lượt không chuyển sang người khác. Bệnh nhân vẫn thấy đề xuất và vẫn trả lời được trong hạn cũ. Bệnh nhân không có tin riêng về lỗi gửi. Không gửi SMS, không gửi email. | Q34, Q36, Q42 |
| AC-16.2 | Đường khác | Đề xuất còn trong hạn. Lần gửi trước không tới. Thời điểm hết hạn đã ghi trên đề xuất là T. | Nhân viên gửi lại trước T. Sau đó bệnh nhân chấp nhận hoặc từ chối trước khi qua T. | Hạn không tính lại từ lúc gửi lại. Bệnh nhân vẫn trả lời được đến hết T. Chấp nhận hoặc từ chối hợp lệ trong khoảng đó có kết quả như khi tin tới ngay từ đầu. Lượt không sang người khác trước khi qua T. | Q20, Q21, Q34 |
| AC-16.3 | Ngoại lệ | Tin của đề xuất không tới. Chưa có chấp nhận hoặc từ chối hợp lệ. Còn người phù hợp kế tiếp và lần gửi kế vẫn còn ít nhất 30 phút. | Thời điểm hiện tại theo giờ Việt Nam qua hạn ghi trên đề xuất. | Việc tin không tới không giữ lượt sau hạn. Đề xuất thành quá hạn. Dòng chờ vẫn còn. Không xét lại đúng suất này. Mời người tiếp theo cùng cách như từ chối. | Q03, Q22, Q34 |

---

Đúng thời điểm hết hạn vẫn là trong hạn; chỉ khi thời điểm hiện tại qua hạn mới là quá hạn (Q22). Mỗi lần định gửi đề xuất, kể cả lần sang người kế, vẫn phải còn ít nhất 30 phút (Q03). Các mốc này nằm trong AC-04.2, AC-05.2, AC-10.5 và AC-10.7.
