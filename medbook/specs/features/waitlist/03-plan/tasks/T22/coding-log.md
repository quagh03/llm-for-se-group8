Trạng thái: Đã chốt

# T22 — Nhật ký hiện thực

> **Bước:** C3 · **Chức năng:** waitlist · **Task:** T22 · **Ngày:** 2026-12-09

Task này là ca kiểm. Không sửa mã sản phẩm. File ca là việc của C4: `tests/waitlist-patient-remove.test.js`.

Harness dùng chung `tests/waitlist-http.js`: cùng `migrateAndSeed({ reset: true })`, header `X-Demo-User-Id`, và `fetch` như `tests/api.test.js`. Không thêm thư viện.

## Duyệt

Người phân tích, 2026-12-09. **Quyết định:** chốt C3. Phạm vi là ca kiểm, không đụng `src/` hay `public/`.
