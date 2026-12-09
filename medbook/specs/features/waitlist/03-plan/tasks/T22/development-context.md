Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T22

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T22 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Tên file đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T22, `api.md` mục remove, AC-02.

T22 chứng minh bệnh nhân gỡ dòng của mình, dòng kia còn, và gỡ dòng người khác bị từ chối. Thêm kết quả hợp đồng khi dòng đang giữ đề xuất `open`. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T22 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-02, AC-02.1 | Gỡ dòng của mình: dòng `removed`. Lần chọn sau không xét dòng đó là Then của tiêu chí; task này đọc trạng thái dòng. | POST remove. Đọc `status`. | AC-02.1. Task T22. |
| AC-02.2 | Hai đích: chỉ dòng được gỡ đổi. Dòng kia giữ `recorded_at`. | Đọc cả hai dòng. | AC-02.2. |
| AC-02.3 | Gỡ dòng người khác: 403. Dòng không đổi. Đề xuất không đổi. | Ca từ chối. | AC-02.3. `api.md`. |
| Hợp đồng khi đang giữ đề xuất `open` | Đề xuất `closed`, `closedReason` `entry_removed`, không thành từ chối. Không tạo lịch. | Đọc trạng thái đề xuất. | Task T22. `api.md`. |

## Quy tắc phải chứng minh

| Thông tin | Liên quan tới T22 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-05 | Bệnh nhân chỉ gỡ dòng của mình. | 403 khi gỡ hộ. | WL-BR-05. |
| RV05 | Đóng đề xuất không tính từ chối, không tạo lịch. | `closed_reason` là `entry_removed`, không phải `declined`. | Impact-analysis RV05. `api.md`. |
| Nguyên tắc I | 14 ca cũ xanh. | Không sửa `api.test.js`. | Task-plan đoạn mở. |

Mời người kế khi slot còn `available` và còn ít nhất 30 phút là hợp đồng gỡ. Task T22 không liệt kê ca người kế; ca quá hạn và sang người là T30, gồm gỡ dòng đang giữ đề xuất. T22 không kéo ca T30 vào file này.

## Giao diện

Không đụng. Căn cứ: task T22.

## Dịch vụ và hợp đồng

Gọi `POST /api/waitlist-entries/:id/remove`. Không sửa route. Căn cứ: task T22.

## Dữ liệu và trạng thái

Đọc trạng thái dòng và đề xuất. Không sửa luật gỡ. Căn cứ: task T22, cột Dữ liệu.

## File mã cần đọc

`tests/api.test.js` mẫu runner. Route gỡ của T13, không sửa. Hợp đồng `api.md` mục remove.

## Quy ước và ràng buộc áp vào T22

Không thêm thư viện kiểm thử. Ca gọi HTTP và đọc kết quả nhìn được. Nguyên tắc VIII.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T13.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-patient-remove.test.js`. Cùng runner `tests/api.test.js`. Không thêm thư viện. Không trình duyệt. |
