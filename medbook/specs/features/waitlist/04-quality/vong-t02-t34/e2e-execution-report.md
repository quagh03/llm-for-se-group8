Trạng thái: Đã chốt

# Vòng T02 … T34 — Kiểm thử đầu cuối trên trình duyệt

> **Bước:** D6 · **Chức năng:** waitlist · **Ngày:** 2026-12-11

Phạm vi là phần đã bàn giao ở D1 và D2 của vòng này: US-01 … US-11. US-12 … US-16 không nằm trong vòng. T01 không có giao diện nên không có ca bấm.

D1 đã chốt của vòng này ghi không chọn trình duyệt, vì lúc đó chuẩn chưa có bước D6. Lượt này chạy vì người yêu cầu thực hiện D6 vừa bổ sung. File D1 không bị sửa.

Nguyên văn Given / When / Then nằm ở `01-requirements/acceptance-criteria.md`. Bảng dưới lấy câu quan sát dùng để phân lối.

## Lệnh

`npm run test:e2e` trong `medbook`, một luồng Chromium, `DATABASE_URL=postgres://medbook:medbook@localhost:55432/medbook` (cùng địa chỉ với `npm test`). Mỗi ca gọi seed reset trước khi bấm. Kết quả lần chạy ghi trong báo cáo này: 40 pass, 0 fail, khoảng 49 giây. Không có ca `test.fixme`.

Ca nằm ở `e2e/waitlist.spec.js`. Bộ test hợp đồng và tích hợp của C4 và D2 không bị thay.

## Bảng phân lối

| AC | Story | Lối | Given | When | Then |
| --- | --- | --- | --- | --- | --- |
| AC-01.1 | US-01 | Trình duyệt | Bệnh nhân chưa có dòng chờ bác sĩ đó | Tự ghi danh đúng bác sĩ | Thấy một dòng, đích là bác sĩ, mức Thường, có mốc ghi nhận |
| AC-01.2 | US-01 | Trình duyệt | Chưa có dòng chờ chuyên khoa đó | Tự ghi danh chuyên khoa | Thấy một dòng, đích chỉ là chuyên khoa, mức Thường |
| AC-01.3 | US-01 | Trình duyệt | Đã gỡ dòng một đích | Ghi lại đúng đích | Dòng mới có mốc khác mốc đã gỡ |
| AC-01.4 | US-01 | Giữ test đã có | — | Gửi thiếu đích, cả hai đích, hoặc đích không có thật | Form chỉ chọn một đích có thật. Payload sai không tạo được trên màn |
| AC-01.5 | US-01 | Trình duyệt | Đang còn dòng một đích | Ghi thêm lần nữa | Báo đã có dòng, một dòng, mốc không đổi |
| AC-01.6 | US-01 | Giữ test đã có | Có bệnh nhân khác | Ghi dòng cho người kia | Form bệnh nhân không có ô chọn người khác |
| AC-02.1 | US-02 | Trình duyệt | Đang có dòng của mình | Bấm Gỡ | Dòng mất. Lần hủy sau mời người còn lại, không mời người đã gỡ |
| AC-02.2 | US-02 | Trình duyệt | Hai dòng, hai đích | Gỡ một dòng | Dòng kia còn, đúng mốc cũ |
| AC-02.3 | US-02 | Giữ test đã có | Dòng của người khác | Gỡ dòng đó | Màn bệnh nhân không có nút gỡ dòng người khác |
| AC-03.1 | US-03 | Trình duyệt | Có dòng và đề xuất đang mở của mình | Mở chỗ của mình | Thấy đích, đề xuất, hạn. Không thấy đề xuất của người khác |
| AC-03.2 | US-03 | Giữ test đã có | Tin gửi không tới | Mở chỗ của mình | Giao diện không tạo trạng thái tin chưa tới |
| AC-03.3 | US-03 | Trình duyệt | Đề xuất đã từ chối | Xem chỗ của mình | Thấy đã kết thúc, kết cục đã từ chối, hết nút trả lời |
| AC-03.4 | US-03 | Trình duyệt | Chưa đăng nhập | Mở ứng dụng | Thấy form đăng nhập, không thấy danh sách chờ |
| AC-03.5 | US-03 | Trình duyệt | Người khác có dòng và đề xuất | Bệnh nhân xem chỗ của mình | Không thấy tên và đề xuất của người kia |
| AC-04.1 | US-04 | Trình duyệt | Đề xuất trực tiếp còn hạn, còn đích khác và một lịch không trùng giờ | Bấm Chấp nhận | Lịch mới chờ xác nhận, đúng hình thức. Đúng đích được gỡ, đích kia còn. Một câu lịch đã đặt. Nhân viên thấy một câu có lịch mới. Suất thành đã đặt |
| AC-04.2 | US-04 | Giữ test đã có | Đúng bằng thời điểm hết hạn | Chấp nhận tại đúng mốc đó | Không có nút để đứng đúng một thời điểm hết hạn |
| AC-04.3 | US-04 | Giữ test đã có | Đề xuất đã quá hạn | Chấp nhận | Nút chấp nhận chỉ hiện khi đề xuất đang mở. Quá hạn không phải một lần bấm |
| AC-04.4 | US-04 | Giữ test đã có | Lúc chấp nhận thì hết điều kiện | Chấp nhận | Gỡ dòng đóng đề xuất trước khi màn còn nút chấp nhận |
| AC-04.5 | US-04 | Giữ test đã có | Hai đề xuất cùng suất | Cả hai chấp nhận | Hai thao tác cùng lúc |
| AC-04.6 | US-04 | Giữ test đã có | Đề xuất đang chờ | Gửi lựa chọn không phải chấp nhận hay từ chối | Nút chỉ gửi hai lựa chọn đó |
| AC-04.7 | US-04 | Giữ test đã có | Đề xuất trỏ dữ liệu không có thật | Chấp nhận | Giao diện không tạo đề xuất đó |
| AC-04.8 | US-04 | Giữ test đã có | Đã có lịch đang hoạt động đúng suất của đề xuất | Chấp nhận | Các nút đang có không dựng được trạng thái này |
| AC-04.9 | US-04 | Giữ test đã có | Đề xuất của một bệnh nhân | Người khác hoặc người chưa đăng nhập chấp nhận | Không có nút chấp nhận trên màn của họ. Cửa chưa đăng nhập đã có AC-03.4 |
| AC-05.1 | US-05 | Trình duyệt | Đề xuất còn hạn, còn người kế | Bấm Từ chối | Kết cục đã từ chối, dòng chờ còn, không có lịch mới, người kế đang được mời |
| AC-05.2 | US-05 | Giữ test đã có | Đúng bằng thời điểm hết hạn | Từ chối tại đúng mốc đó | Không bấm được đúng một thời điểm |
| AC-05.3 | US-05 | Giữ test đã có | Đề xuất đã kết thúc | Từ chối tiếp | Không còn nút Từ chối |
| AC-05.4 | US-05 | Giữ test đã có | Lúc từ chối thì hết điều kiện nhưng nút vẫn còn | Từ chối | Màn không giữ nút sau khi điều kiện đã vỡ |
| AC-06.1 | US-06 | Trình duyệt | Bệnh nhân và bác sĩ có thật, chưa có dòng | Ghi giúp | Thấy tên bệnh nhân và đúng bác sĩ |
| AC-06.2 | US-06 | Trình duyệt | Chưa có dòng chuyên khoa | Ghi giúp chuyên khoa | Thấy tên bệnh nhân và đúng chuyên khoa |
| AC-06.3 | US-06 | Trình duyệt | Mã bệnh nhân không có thật | Ghi giúp | Báo không tìm thấy bệnh nhân, không có dòng. Form không gửi được thiếu đích hoặc cả hai đích |
| AC-06.4 | US-06 | Trình duyệt | Đang còn dòng đúng đích | Ghi giúp lần nữa | Báo đã có dòng, mốc trên màn bệnh nhân không đổi |
| AC-06.5 | US-06 | Trình duyệt | Bệnh nhân đã đăng nhập, rồi đăng xuất | Nhìn cửa ghi giúp | Không thấy nút Ghi giúp. Sau đăng xuất chỉ còn form đăng nhập |
| AC-07.1 | US-07 | Trình duyệt | Có dòng đang còn | Nhân viên bấm Gỡ | Dòng mất. Lần chọn sau mời người còn lại |
| AC-07.2 | US-07 | Trình duyệt | Hai đích, một dòng do bệnh nhân tự ghi | Nhân viên gỡ một đích | Đích kia còn, đúng mốc |
| AC-07.3 | US-07 | Giữ test đã có | Dòng của người khác | Bệnh nhân gỡ dòng đó | Không có nút trên màn bệnh nhân |
| AC-08.1 | US-08 | Trình duyệt | Có Thường, Ưu tiên, và một dòng sắp gán Khẩn. Suất còn đủ 30 phút | Gán Khẩn rồi hủy lịch | Đề xuất đầu thuộc dòng Khẩn |
| AC-08.2 | US-08 | Trình duyệt | Dòng đang Khẩn, còn Ưu tiên và Thường | Hạ xuống Thường rồi hủy lịch | Đề xuất đầu thuộc dòng Ưu tiên |
| AC-08.3 | US-08 | Trình duyệt | Bệnh nhân tự ghi danh | Nhìn dòng vừa ghi | Thấy Thường, không có nút Khẩn hay Ưu tiên |
| AC-09.1 | US-09 | Trình duyệt | Nhiều dòng và một đề xuất đang mời | Nhân viên mở danh sách chờ | Thấy mọi dòng và tên người đang được mời |
| AC-09.2 | US-09 | Trình duyệt | Có đề xuất đã từ chối và người được mời tiếp | Nhân viên xem | Thấy Đã từ chối và câu đã mời người kế |
| AC-09.3 | US-09 | Trình duyệt | Chưa đăng nhập | Mở ứng dụng | Không thấy danh sách của quầy |
| AC-09.4 | US-09 | Trình duyệt | Có dòng của người khác | Bệnh nhân xem | Không thấy những dòng đó, không thấy bảng của nhân viên |
| AC-10.1 | US-10 | Trình duyệt | Suất còn đủ 30 phút, một dòng Khẩn và một dòng Thường chờ lâu hơn | Hủy lịch trực tiếp | Một đề xuất cho dòng Khẩn, đủ bác sĩ, khoa, ngày, giờ, hình thức, hạn 15 phút. Dòng chờ còn. Nhân viên thấy một câu đã mời. Vế «không đặt được» không kiểm, vì decision.md đã bỏ |
| AC-10.2 | US-10 | Trình duyệt | Lịch đã xác nhận, hình thức online, cùng kiểu ứng viên AC-10.1 | Nhân viên xác nhận rồi hủy | Vẫn một đề xuất cho dòng Khẩn, hình thức Tư vấn online |
| AC-10.3 | US-10 | Trình duyệt | Một dòng đúng bác sĩ, một dòng đúng khoa, một dòng bác sĩ khác, một dòng khoa khác | Hủy lịch | Chỉ mời người đứng trước trong hai dòng khớp. Hai dòng kia không có đề xuất |
| AC-10.4 | US-10 | Giữ test đã có | Hai mốc chờ lệch dưới một phút | Hủy lịch | Giao diện không tạo hai mốc đó |
| AC-10.5 | US-10 | Giữ test đã có | Đề xuất tới hạn, còn người kế | Thời điểm qua hạn | Không có nút cho hết hạn. Quá hạn chỉ xảy ra trong request |
| AC-10.6 | US-10 | Trình duyệt | Người đang giữ đề xuất từ chối, còn người kế | Bấm Từ chối | Người đã từ chối hết nút chấp nhận và còn dòng chờ. Người kế có đề xuất mới, hạn khoảng 15 phút |
| AC-10.7 | US-10 | Trình duyệt | Suất còn dưới 30 phút, có người đang chờ | Giữ chỗ rồi hủy | Nhân viên thấy câu không mời vì dưới 30 phút. Không có đề xuất |
| AC-10.8 | US-10 | Giữ test đã có | Hủy không thành công | Gửi lệnh hủy | Kết quả là mã 404, 409, 403. Bệnh nhân không có nút hủy lịch người khác |
| AC-10.9 | US-10 | Trình duyệt | Có người đang chờ | Nhân viên thêm khung giờ | Không có đề xuất và không có câu đã mời |
| AC-10.10 | US-10 | Giữ test đã có | Hình thức không phải trực tiếp hay online | Định gửi đề xuất | Form chỉ có hai hình thức đó |
| AC-10.11 | US-10 | Trình duyệt | Suất có giờ kết thúc trước giờ bắt đầu, có người đang chờ | Giữ chỗ rồi hủy | Nhân viên thấy câu suất không hợp lệ vì giờ ngược hoặc chồng giờ. Không có đề xuất |
| AC-10.12 | US-10 | Giữ test đã có | Mức không thuộc Khẩn, Ưu tiên, Thường | Hủy lịch | Nút mức chỉ có ba giá trị đó |
| AC-10.13 | US-10 | Giữ test đã có | Slot, bác sĩ hoặc chuyên khoa không có thật | Định chọn người | Giao diện không tạo đích không có thật |
| AC-10.14 | US-10 | Trình duyệt | Người đứng đầu có lịch trùng giờ, còn người kế | Hủy lịch | Người trùng giờ không có đề xuất và lịch cũ còn. Người kế đang được mời |
| AC-10.15 | US-10 | Trình duyệt | Người đứng đầu đang giữ đề xuất suất khác | Hủy một suất mới | Người đó vẫn một đề xuất cũ. Người kế nhận suất mới |
| AC-10.16 | US-10 | Giữ test đã có | Người được xét đang có lịch hoạt động đúng suất vừa chọn | Định tạo đề xuất | Các nút đang có không dựng được trạng thái này |
| AC-10.17 | US-10 | Trình duyệt | Suất đang có đề xuất chưa kết thúc | Người khác bấm Giữ chỗ | Theo đánh đổi đã chốt: giữ chỗ thành công, đề xuất vẫn Đang mời, không hiện «suất không còn dành cho đề xuất này». Không kiểm Then gốc |
| AC-10.18 | US-10 | Trình duyệt | Một dòng tự ghi, chưa gán mức | Hủy lịch | Dòng hiện Thường và người đó nhận đề xuất |
| AC-11.1 | US-11 | Trình duyệt | Không có dòng khớp đích | Hủy lịch | Nhân viên thấy «không có người chờ phù hợp». Người khác vẫn Giữ chỗ được |
| AC-11.2 | US-11 | Trình duyệt | Chỉ một người và người đó từ chối | Hết người | Nhân viên thấy «đã xét hết danh sách, không ai nhận». Người đã từ chối hết nút chấp nhận. Người khác vẫn Giữ chỗ được |
| AC-11.3 | US-11 | Trình duyệt | Suất đang có đề xuất chưa kết thúc | Nhân viên xem, người khác bấm Giữ chỗ | Không thấy hai ghi chú của suất trống. Theo đánh đổi đã chốt, Giữ chỗ vẫn thành công và đề xuất vẫn Đang mời. Không kiểm Then gốc «không đặt được» |
| AC-12.1 … AC-12.7 | US-12 | Bỏ qua | Nhân viên trả lời thay | — | Story người xếp Should, ngoài vòng T02 … T34 |
| AC-13.1 … AC-13.4 | US-13 | Bỏ qua | Nhân viên chỉ người để mời trước | — | Story người xếp Could, ngoài vòng này |
| AC-14.1 … AC-14.3 | US-14 | Bỏ qua | Nhân viên bỏ qua người đang tới lượt | — | Story người xếp Could, ngoài vòng này |
| AC-15.1 … AC-15.3 | US-15 | Bỏ qua | Nhân viên dừng chuỗi mời | — | Story người xếp Could, ngoài vòng này |
| AC-16.1 … AC-16.3 | US-16 | Bỏ qua | Tin chưa tới và gửi lại | — | Story người xếp Should, ngoài vòng này |

## Ca Pass

40 ca trong `e2e/waitlist.spec.js`, mỗi ca một mã AC ở cột Trình duyệt phía trên. Lần chạy `npm run test:e2e` ghi ở mục Lệnh: tất cả pass.

Một lần chạy trước đó, AC-03.1 fail vì câu kiểm nhìn cả ô chọn đích. Ô đó liệt kê mọi bác sĩ, kể cả bác sĩ người khác không chờ. Câu kiểm được thu về danh sách dòng và danh sách đề xuất. Đó không phải lỗi trên màn của sản phẩm. Lần chạy ghi trong báo cáo này đã pass ca đó.

## Ca Fail

Không có.

## Ca chưa viết bước bấm

Không có. Mọi dòng Trình duyệt đều có bước bấm trong `e2e/waitlist.spec.js`.

## Tiêu chí đã xác minh trên trình duyệt

AC-01.1, AC-01.2, AC-01.3, AC-01.5, AC-02.1, AC-02.2, AC-03.1, AC-03.3, AC-03.4, AC-03.5, AC-04.1, AC-05.1, AC-06.1, AC-06.2, AC-06.3, AC-06.4, AC-06.5, AC-07.1, AC-07.2, AC-08.1, AC-08.2, AC-08.3, AC-09.1, AC-09.2, AC-09.3, AC-09.4, AC-10.1, AC-10.2, AC-10.3, AC-10.6, AC-10.7, AC-10.9, AC-10.11, AC-10.14, AC-10.15, AC-10.17, AC-10.18, AC-11.1, AC-11.2, AC-11.3.

Phần Then nhìn thấy được mới được kiểm. Ứng dụng không có màn bác sĩ, không có chỗ hiện SMS hay email. AC-04.1 vì vậy không kiểm «bác sĩ không nhận tin». Câu nhân viên «Có lịch mới» xuất hiện một lần. Câu «Đã mời» của bước tạo đề xuất vẫn nằm trên màn vì đó là việc đã xảy ra trước khi chấp nhận.

AC-03.3 bấm đường đã từ chối. Quá hạn không có nút. Thu hồi thuộc US-15, đã bỏ qua. AC-06.3 bấm mã bệnh nhân không có thật. AC-09.2 bấm đường từ chối. AC-10.9 bấm thêm khung giờ, không bấm mở lại slot đang chặn. AC-10.11 bấm giờ kết thúc trước giờ bắt đầu, không dựng thêm ca chồng giờ. Cùng một câu trên màn.

## Tiêu chí cố ý không đưa lên trình duyệt

Giữ ở bộ test C4 và D2, không viết ca trình duyệt:

| Nhóm | AC | Lý do | Chỗ test đang có |
| --- | --- | --- | --- |
| Dữ liệu form không tạo được | AC-01.4, AC-01.6, AC-06.3 phần thiếu đích và cả hai đích, AC-04.6, AC-04.7, AC-10.10, AC-10.12, AC-10.13 | Không có nút hoặc ô để gửi payload đó | `tests/waitlist-patient-entry.test.js`, `tests/waitlist-staff-entry.test.js`, `tests/waitlist-accept.test.js`, `tests/waitlist-no-offer.test.js`, `tests/waitlist-skip.test.js` |
| Không có nút trên màn của vai đó | AC-02.3, AC-04.9, AC-05.3, AC-07.3 | Hành động When không có nút | `tests/waitlist-patient-remove.test.js`, `tests/waitlist-accept.test.js`, `tests/waitlist-decline.test.js`, `tests/waitlist-staff-remove.test.js` |
| Đúng một thời điểm hoặc không có việc nền | AC-04.2, AC-04.3, AC-05.2, AC-10.4, AC-10.5 | Hạn và mốc chờ không bấm được | `tests/waitlist-accept.test.js`, `tests/waitlist-decline.test.js`, `tests/waitlist-first-offer.test.js`, `tests/waitlist-expiry.test.js` |
| Hai thao tác cùng lúc | AC-04.5 | Ngoài một luồng trình duyệt | `tests/waitlist-accept.test.js` |
| Trạng thái các nút đang có không dựng được | AC-03.2, AC-04.4, AC-04.8, AC-05.4, AC-10.8, AC-10.16 | Tin chưa tới, mã HTTP, lịch trùng đúng suất của đề xuất | `tests/waitlist-patient-view.test.js`, `tests/waitlist-accept.test.js`, `tests/waitlist-decline.test.js`, `tests/waitlist-no-offer.test.js`, `tests/waitlist-skip.test.js` |

Bỏ qua, không viết ca: AC-12.1 … AC-12.7, AC-13.1 … AC-13.4, AC-14.1 … AC-14.3, AC-15.1 … AC-15.3, AC-16.1 … AC-16.3. `prioritized-backlog.md` xếp US-12 và US-16 là Should, US-13 … US-15 là Could. D1 của vòng này đã để các story đó ngoài phạm vi.

## Đánh đổi đã chốt

`02-design/decision.md`, mục Người chọn, phương án 2: suất đang có đề xuất chưa kết thúc vẫn đặt được theo luồng thường. AC-10.17, vế «không đặt được» của AC-10.1, và AC-11.3 theo nghĩa suất biến khỏi giờ trống, không nằm trong phương án đã chọn.

- AC-10.1 không kiểm vế «không đặt được». Ca kiểm đề xuất, hạn 15 phút, câu đã mời, và dòng chờ còn.
- AC-10.17: người khác bấm Giữ chỗ và thấy lịch chờ xác nhận. Người được mời vẫn thấy Đang mời và nút Chấp nhận, không thấy «suất không còn dành cho đề xuất này».
- AC-11.3: trong lúc đề xuất đang mở, nhân viên không thấy «không có người chờ phù hợp» và không thấy «đã xét hết danh sách, không ai nhận». Người khác vẫn Giữ chỗ được. Đề xuất vẫn Đang mời.

## Duyệt

Người dùng, 2026-12-11. Chấp nhận báo cáo D6.

- [x] Mỗi ca trình duyệt trỏ về một tiêu chí trong phạm vi đã bàn giao.
- [x] Không có ca cho story người đã xếp ngoài phạm vi.
- [x] Ca của Then đã bị `decision.md` đổi khóa đúng đánh đổi đã chốt.
- [x] Ca đồng thời, đúng một thời điểm, và dữ liệu giao diện không tạo được vẫn nằm ở bộ test C4 hoặc D2.
- [x] `npm run test:e2e` đã chạy. Không có fail trên lần chạy ghi trong báo cáo này.

Báo cáo này chưa kết luận sẵn sàng phát hành.
