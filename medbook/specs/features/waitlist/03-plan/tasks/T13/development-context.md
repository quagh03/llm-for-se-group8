Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T13

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T13 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Nhánh id không phải số dùng cùng lời của T12. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T13, `api.md` mục remove.

T13 thêm `POST /api/waitlist-entries/:id/remove` vào router T11. Body rỗng. Một lời gọi tới hàm T07.

## Story và tiêu chí

| Thông tin | Liên quan tới T13 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-02, AC-02.1, AC-02.2, AC-02.3 | Cửa HTTP bệnh nhân gỡ. Luật ở T07. | Thêm route. | Task T13. |
| US-07, AC-07.1, AC-07.2, AC-07.3 | Cùng route cho nhân viên. | Cùng route. | Task T13. |

## Quy tắc phải thực thi

| Thông tin | Liên quan tới T13 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Nguyên tắc III | Một lời gọi. Không SQL. Không luật gỡ trong handler. | Áp vào. | Task T13. |
| `api.md` | Body rỗng. 200, `data` là dòng `removed`. 403, 404, 409 đúng bảng, gồm nhánh đóng đề xuất và mời người kế do T07 làm. | Trả đúng body hàm T07 trả, bọc `data` khi thành công. | Task T13. `api.md`. |
| HT-BR-02 | `demoAuth`. | Dùng lại. | `api.md`. |

`:id` không đọc ra số thì coi là không tìm thấy, câu «Không tìm thấy dòng chờ». Cùng lời T12: service gọi `toInt`, route không ném. T13 không chọn chỗ khác.

## Giao diện

Không đụng. Căn cứ: task T13.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T13 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| Hàm gỡ T07 | Một lời gọi. | Gọi. | Task T13. |
| Router T11 | Thêm route. | Đổi file route. | Task T13. |
| HT-API-16 | Không gọi hủy và không sửa hủy. | Không đụng. | Task-plan mục Ngoài task. |

## Dữ liệu và trạng thái

Không đụng trực tiếp. Căn cứ: task T13.

## File mã cần đọc

| File | Liên quan tới T13 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `src/routes/waitlist.routes.js` | File đích. | Thêm route. | Task T13. |
| `src/services/waitlistService.js` | Hàm T07. | Gọi. | Task T13. |
| `src/utils/validate.js` | `toInt`. | Đọc. Không sửa. | `api.md`: id không đọc ra số. |

## Quy ước và ràng buộc áp vào T13

Nguyên tắc I, II, III, VIII. Không thêm test. Ca gỡ là T22 và T23. Không sửa handler lỗi.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T07 và T11.

Không có rủi ro mới.

## Người chốt

Dấu của người dùng, 2026-12-09. Không mở câu thứ hai.

Nhánh id không phải số dùng đúng lời 1 của T12: service `toInt`, `null` thì 404 «Không tìm thấy dòng chờ», route chỉ đưa `req.params.id` vào hàm T07.
