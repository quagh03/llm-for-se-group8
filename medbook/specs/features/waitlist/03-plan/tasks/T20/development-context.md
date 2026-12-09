Trạng thái: Đã chốt

# Quản lý linh hoạt danh sách chờ — Ngữ cảnh T20

> **Bước:** C2 · **Chức năng:** waitlist · **Task:** T20 · **Ngày:** 2026-12-09
> **Vai:** Người thực hiện. Chưa viết mã, chưa lập kế hoạch code.
> **Chốt:** người dùng, 2026-12-09. Tên file đã có lời ở cuối file. Không còn mục mở.
> **Nguồn:** `task-plan.md` mục T20 và đoạn mở «Task kiểm thử», `api.md` mục `POST /api/waitlist-entries`, AC-01 trong `acceptance-criteria.md`, nguyên tắc I và VIII.

T20 chứng minh bệnh nhân tạo được một dòng một đích, bị từ chối khi trùng hoặc khi ghi hộ, và hai request cùng lúc chỉ còn một dòng `active`. Ca mới nằm trong `tests/waitlist-*.test.js`. Không sửa service.

## Story và tiêu chí

| Thông tin | Liên quan tới T20 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| US-01, AC-01.1 | Một bác sĩ, không ghi chuyên khoa trên cùng dòng. Dòng của bệnh nhân đang đăng nhập, mức Thường, mốc lúc ghi. | Ca kiểm gọi POST. | AC-01.1. Task T20. |
| AC-01.2 | Một chuyên khoa, không ghi bác sĩ trên cùng dòng. | Ca thứ hai. | AC-01.2. |
| AC-01.3 | Sau khi gỡ, ghi lại cùng đích tạo dòng mới, mốc mới. Gỡ là hợp đồng đã có; task này chứng minh lần ghi lại. | Gọi remove rồi ghi lại, đọc mốc. | AC-01.3. Task T20 liệt kê AC-01.3. |
| AC-01.4 | Thiếu đích, cả hai đích, hoặc đích không có thật: không tạo dòng, có câu thiếu hoặc sai. | Kỳ vọng 400 hoặc 404 đúng bảng, không có dòng mới. | AC-01.4. `api.md`. |
| AC-01.5 | Còn dòng `active` cùng đích: 409 «Đã có dòng chờ cho đích này». Dòng cũ giữ `recordedAt`. | Đọc dòng sau lời từ chối. | AC-01.5. |
| AC-01.6 | Ghi cho bệnh nhân khác: 403 «Không đủ quyền». Không tạo dòng cho người kia. | Ca ghi hộ. | AC-01.6. |
| Cửa 401 | Gọi POST không header, header không phải số, hoặc người dùng không có. Ba câu đang có. | Gọi cửa `demoAuth`. | Task T20, cột Hợp đồng. `api.md`. |

## Quy tắc phải chứng minh

Ca không sửa chỗ thực thi. Kết quả kỳ vọng:

| Thông tin | Liên quan tới T20 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| WL-BR-04, WL-BR-06, WL-BR-07 | Một đích. Trùng đích còn `active` thì từ chối, mốc cũ không đổi. | Chứng minh qua HTTP. | Các mã. AC-01. |
| WL-BR-05, phần ghi hộ | Bệnh nhân không ghi cho người khác. | 403, dữ liệu không đổi. | WL-BR-05. |
| WL-BR-09 | Tự ghi lưu Thường. | Đọc `priority` `normal`. | `api.md`. |
| Nguyên tắc VIII | Hai request cùng lúc, không khoanh bằng số giây. Chỉ mục T01 từ chối lần thứ hai. | Ca đồng thời. | Task-plan đoạn mở nhóm kiểm thử. Task T20, cột Dữ liệu. |
| Nguyên tắc I | `npm test` giữ xanh 14 ca trong `tests/api.test.js`. | Không sửa file đó. | Nguyên tắc I. Task-plan đoạn mở. |

## Giao diện

Không đụng. Căn cứ: task T20, cột Giao diện.

## Dịch vụ và hợp đồng

| Thông tin | Liên quan tới T20 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `POST /api/waitlist-entries` | Body bệnh nhân chỉ một đích. Không gửi mức. | Gọi. Không sửa route. | Task T20. `api.md`. |
| Hàm ghi T03 | Không sửa. | Không sửa service. | Task T20, cột Dịch vụ. |

## Dữ liệu và trạng thái

| Thông tin | Liên quan tới T20 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `waitlist_entries` | Đọc dòng đã ghi: một dòng `active`, `recorded_at` không đổi khi 409. | Đọc. Ca đồng thời để chỉ mục từ chối lần thứ hai. | Task T20. |
| `tests/api.test.js` | `before` và `beforeEach` gọi `migrateAndSeed({ reset: true })`. | Không sửa. Ca mới không làm 14 ca đỏ. | `api.test.js`. Nguyên tắc I. |

`reset: true` truncate bảng cũ và kéo theo ba bảng mới vì khóa ngoại. Căn cứ: ngữ cảnh T01 mục Người chốt câu 7.

## File mã cần đọc

| File | Liên quan tới T20 | Dùng lại hay đổi | Căn cứ |
| --- | --- | --- | --- |
| `tests/api.test.js` | Mẫu `node:test`, `assert`, `headers`, `request`, `migrateAndSeed`. | Không sửa. Ca mới dùng cùng runner. | `package.json` script `test`: `node --test tests/*.test.js`. Nguyên tắc II: không thêm thư viện kiểm thử. |
| `src/routes/waitlist.routes.js` | Route T11. | Không sửa. | Task T20 phụ thuộc T11. |
| `server.js` | `app` và `migrateAndSeed` được test cũ require. | Không sửa. | `api.test.js`. |

## Quy ước và ràng buộc áp vào T20

Không thêm thư viện kiểm thử. Ca gọi HTTP và đọc kết quả nhìn được. Không viết ca bằng cách mô tả lại code. Căn cứ: task-plan đoạn mở nhóm kiểm thử. Nguyên tắc VIII.

## Phụ thuộc, rủi ro và chỗ đã chốt

Phụ thuộc: T11. Task hiện thực đã bàn giao trước khi chọn ca này. Căn cứ: task-plan đoạn mở.

## Người chốt

Dấu của người dùng, 2026-12-09.

| # | Lời |
| --- | --- |
| 1 | File là `tests/waitlist-patient-entry.test.js`. Một task kiểm thử một file. `node --test tests/*.test.js` trong `package.json` đã khớp tên này. Không sửa script. Runner, `fetch`, header `X-Demo-User-Id` và `migrateAndSeed({ reset: true })` lấy đúng `tests/api.test.js`. Không thêm thư viện. Không trình duyệt. |
