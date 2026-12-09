Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T07

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T07 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Câu SQL lấy ở T02 đã chốt. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T07, `api.md` mục `POST /api/waitlist-entries/:id/remove`, `blueprint.md` hàng `open` sang `closed` khi gỡ, `business-rules.md` WL-BR-05, RV05 trong `impact-analysis.md`.

T07 thêm luật gỡ trong `waitlistService`. Bệnh nhân gỡ dòng của mình. Nhân viên gỡ mọi dòng. Route gắn ở T13.

## Story và tiêu chí

| Thông tin | Liên quan tới T07 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-02, AC-02.1 | Bệnh nhân gỡ dòng của mình: dòng thành `removed`. Lần chọn sau không xét dòng đó. | Cập nhật `status`. | AC-02.1. Task T07. |
| US-02, AC-02.2 | Gỡ một dòng: dòng đích khác giữ nguyên, kể cả `recorded_at`. | Không sửa dòng kia. | AC-02.2. |
| US-02, AC-02.3 | Bệnh nhân gỡ dòng người khác: 403 «Không đủ quyền». Dòng không đổi. Đề xuất không đổi. | Từ chối. | AC-02.3. `api.md` hàng 403. |
| US-07, AC-07.1 | Nhân viên gỡ dòng đang còn, gồm dòng bệnh nhân tự ghi. | Cùng luật gỡ, không kiểm chủ với nhân viên. | AC-07.1. |
| US-07, AC-07.2 | Gỡ một trong hai đích: dòng kia còn, giữ mốc. | Không sửa dòng kia. | AC-07.2. |
| US-07, AC-07.3 | Người không phải nhân viên gỡ dòng không phải của mình: 403. Dòng không đổi. | Từ chối. | AC-07.3. |
| Hợp đồng khi dòng đang giữ đề xuất `open` | Trong cùng giao dịch: đề xuất thành `closed`, `closed_reason` `entry_removed`, không tạo lịch, không tính là từ chối. Slot còn `available` và còn ít nhất 30 phút thì nhiều nhất một đề xuất cho người kế và tin tương ứng. Slot không còn `available` thì không mời. | Gọi phép so của T06 và phép chọn của T05 trong cùng giao dịch. | Task T07. `api.md` đoạn sau dữ liệu ra. Blueprint hàng gỡ. RV05. |

Không có mã dòng: 404 «Không tìm thấy dòng chờ». Dòng đã `removed`: 409 «Dòng chờ không còn», không ghi thêm, không gọi phép chọn. `:id` không đọc ra số là việc route T13.

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T07 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-05 | Bệnh nhân gỡ dòng của mình. Nhân viên gỡ mọi dòng. Người khác: dòng không đổi, câu không đủ quyền. | Thực thi. | WL-BR-05. |
| Blueprint hàng gỡ | `active` sang `removed`. Dòng đích khác không đổi. | Cập nhật đúng dòng. | Blueprint bảng chuyển dòng chờ. |
| RV05 | Đóng đề xuất của đúng dòng, không tính từ chối, không tạo lịch, rồi mời người kế khi slot còn `available` và còn ít nhất 30 phút. | Thực thi trong cùng giao dịch. | Impact-analysis hàng RV05. `api.md`. |
| WL-BR-23 | Từ chối là `declined`. `entry_removed` không nằm trong tập đó. | Không ghi `declined`. | Blueprint: `closed` không tính là từ chối. |
| SR04 | Cập nhật đề xuất không trả dòng thì không đề xuất kế, không lịch, không tin của lượt đó. | Dừng nhánh mời của lượt đó. | SR04. Task T06. |
| Thứ tự khóa | Slot, rồi lịch khi cần, rồi update đề xuất có điều kiện, trong giao dịch của service. | Giữ thứ tự. Không sửa thứ tự khóa của `cancelAppointment`. | Blueprint mục Đồng thời. |

## Giao diện

Không có thành phần giao diện. Căn cứ: task T07, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T07 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlistService` | Gọi phép chọn T05 và so hạn T06 trong cùng giao dịch. Không gọi `appointmentService`. | Thêm luật gỡ. | Task T07. |
| `POST /api/waitlist-entries/:id/remove` | Body rỗng. 200, `data` là dòng đã `removed`, do route bọc. Câu lỗi đúng bảng. | Hàm trả dòng hoặc lỗi. Route ở T13. | `api.md`. |
| `appointmentRepository.create` | Không gọi. Không tạo lịch. | Không ghi `appointments`. | `api.md`: không tạo lịch. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T07 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlist_entries.status` | Dòng được gỡ thành `removed`. Dòng khác không đổi `recorded_at`. | Cập nhật một dòng. | Task T07. |
| `waitlist_offers` | Nếu đang `open` của dòng đó: `closed` và `closed_reason` `entry_removed`. Có thể ghi đề xuất kế. | Cập nhật và có thể ghi. | `api.md`. |
| `waitlist_messages` | Tin của lượt mời kế khi phép chọn tạo được. | Ghi khi T05 ghi. | Task T07, cột Dữ liệu. |
| `slots`, `appointments` | Không đổi trạng thái vì lần gỡ. | Không đổi. | `api.md`: không tạo lịch. Blueprint: slot không còn `available` thì không mời. |

`entry_id` trên đề xuất còn trỏ sau khi dòng `removed`. Không xóa dòng. Căn cứ: ngữ cảnh T01 mục Người chốt câu 6. Blueprint cột `entry_id`.

## File mã cần đọc

| File | Liên quan tới T07 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/services/waitlistService.js` | Luật gỡ, gọi hàm T05 và T06. | Đổi. | Task T07. |
| `src/services/appointmentService.js` | `cancelAppointment` không phải cửa gỡ dòng. | Không sửa. | Blueprint: không sửa F-2. |
| Ngữ cảnh T02 | `markEntryRemoved`, `findOpenOfferByEntryId`, `updateOfferIfOpen`. | Gọi. | Ngữ cảnh T02 mục Người chốt. |

## Quy ước và ràng buộc áp vào T07

| Thông tin | Liên quan tới T07 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III, V | Một giao dịch. Khóa đúng thứ tự. Không SQL trong route. | Áp vào hàm gỡ. | Blueprint mục Đồng thời. |
| Nguyên tắc I, II, VIII | Không đổi endpoint cũ, không thư viện, không test ở task này. Ca gỡ là T22 và T23. | Giữ. | Các nguyên tắc. Task-plan. |

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc của T07: T03 và T06. T13 gắn route và không thuộc việc của task này.

Rủi ro đã có: gỡ dòng đang giữ đề xuất đụng cùng giao dịch slot với lúc hủy. HT-API-16 không đổi. Căn cứ: impact-analysis hàng RV05.

## Người chốt

Dấu của người dùng, 2026-12-09. Không có câu lỗi mới. Bảng gỡ trong `api.md` đủ câu.

Tìm đề xuất đang giữ dòng bằng `findOpenOfferByEntryId`. Gỡ dòng bằng `markEntryRemoved`. Đóng đề xuất đó bằng `updateOfferIfOpen` sang `closed`, `closed_reason` `entry_removed`. Update không trả dòng thì dừng, không gọi phép chọn. Không viết câu SQL khác. `:id` không phải số do service `toInt`, đã chốt ở T12 và áp cùng cách cho hàm gỡ: `null` thì 404 «Không tìm thấy dòng chờ», route không tự ném.
