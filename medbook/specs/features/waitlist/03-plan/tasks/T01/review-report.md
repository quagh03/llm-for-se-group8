Trạng thái: Đã chốt

# T01 — Review mã và test

> **Bước:** C5 · **Chức năng:** waitlist · **Task:** T01 · **Ngày:** 2026-12-09
> **Vai:** Người review. Lượt này không sửa mã.
> **Phạm vi đã đọc:** `src/db/migrate.js`, `tests/waitlist-schema.test.js`, `package.json` (dòng `test`), development-context đã chốt, nguyên tắc I, II, IV, V, VII.

Review nhìn bản mã sau khi CHECK `closed_reason` đã có `is not null`. Việc sửa đó xảy ra trong C4, trước lượt này, vì ca kiểm fail. Lượt review không sửa thêm file nào.

## Đã soát

Đúng task. Ba bảng đứng sau chỉ mục lịch, theo thứ tự khóa ngoại. Bốn chỉ mục đúng tên, đúng khóa, đúng phần dòng. `priority` không CHECK và không mặc định. `patients` và các bảng cũ không thêm cột. `seed.js`, `server.js`, `tests/api.test.js` không đổi.

Không phá hợp đồng đang chạy. 14 test cũ nằm trong cùng lần `npm test` và xanh. Chỉ mục `one_active_appointment_per_slot` còn trong catalog.

Quyền sở hữu: T01 không có đường ghi qua ứng dụng. Khóa ngoại và CHECK là lớp dữ liệu, chưa phải lớp “ai được ghi”. Việc đó thuộc task sau. Không có lỗ sở hữu để sửa trong diff này.

Đồng thời: bốn chỉ mục là lớp cuối của nguyên tắc V cho đúng các cặp đã chốt. Ca đồng thời trong file schema thấy đúng một dòng thắng. Không có giao dịch ứng dụng trong task này; development-context để việc đó cho task sau.

Xử lý lỗi: middleware vẫn có thể lộ `error.message` của PostgreSQL nếu sau này có đường ghi mà service không bắt. T01 không mở đường đó và không được sửa middleware. Đây là giới hạn đã ghi trong development-context, không phải defect của diff.

`create table if not exists` không sửa bảng đã tạo sai hình. Bản CHECK yếu hơn chỉ từng có trên volume tạo trong phiên này, và đã bị xóa trước lần chạy cuối. Mã được chốt không chứa bản yếu đó. Không thêm `alter` hay `drop` vào `migrate.js`, vì làm vậy sẽ đụng dữ liệu người dùng ở những lần khởi động sau.

Test không khóa câu tiếng Việt, không khóa một lỗi đã biết. Cờ `--test-concurrency=1` là cách duy nhất để thêm file test thứ hai mà không sửa `tests/api.test.js` và không để hai file `truncate` chồng nhau. Ca đồng thời bên trong `tests/api.test.js` vẫn là hai request trong một process; cờ này không đụng ca đó.

## Issue

Không có issue. Không có mục nào để điền Chấp nhận, Sửa đề xuất, hay Từ chối.

## C6

C6 bỏ qua: không có issue nào được chấp nhận.

## Duyệt

Người phân tích, 2026-12-09.

- [x] Mã không bị sửa trong lượt review này.
- [x] Không có issue nên không có mức để bỏ trống. Phần “Đã soát” ghi những chỗ đã xem và vì sao không thành issue.
- [x] Không có issue Critical hoặc Major cần quyết định.

**Quyết định:** chốt C5. Sang C7, không qua C6.
