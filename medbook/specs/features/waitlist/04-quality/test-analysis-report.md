Trạng thái: Đã chốt

# T01 — Phân tích kết quả kiểm thử

> **Bước:** D3 · **Chức năng:** waitlist · **Ngày:** 2026-12-09
> **Vai:** Người dẫn kiểm thử. Chưa kết luận sẵn sàng phát hành.
> **Nguồn:** `test-execution-report.md`, hồ sơ yêu cầu đã chốt ở phần schema, `handoff.md` của T01

## Tóm tắt chạy test

`npm test` trên cơ sở dữ liệu bài tập: 36 pass, 0 fail. 14 ca là hợp đồng đang chạy. 22 ca là tích hợp của schema T01, gồm bốn ca hai câu `insert` song song. `npm run lint` thoát mã 0.

Không có lỗi mở trong lần chạy này.

## Lỗi

Không có lỗi còn lại để gán mức.

Một lỗi đã xuất hiện rồi đã được sửa trước lần chạy này, trong C4: công thức CHECK chép nguyên từ development-context không chặn đề xuất `closed` thiếu `closed_reason`. PostgreSQL coi CHECK ra NULL là đạt. Quy tắc chữ (lời 5) nói khi `closed` thì lý do phải là một trong sáu mã. Mã thêm `closed_reason is not null`. Ca tương ứng pass ở lần chạy được phân tích. Không cần hướng xử lý thêm cho lỗi đó.

## Mức ảnh hưởng

Phần schema đã bàn giao làm được những việc T01 nhận: từ chối trùng, nhận dòng sau khi gỡ, giữ `recorded_at` khi migrate lại, không để seed ghi vào ba bảng, từ chối đích không hợp lệ và lý do đóng không hợp lệ. 16 endpoint cũ không đổi trong lần chạy này.

Ảnh hưởng không trải ra task chưa bàn giao. Chưa có đường ghi waitlist qua ứng dụng, nên chưa thể nói người dùng đã thấy câu lỗi nào.

## Nguyên nhân có thể

Không có lỗi mở nên không có nguyên nhân còn để truy. Nguyên nhân của lỗi đã sửa là logic ba giá trị của SQL, không phải dữ liệu mẫu hay lệnh test.

## Khuyến nghị hồi quy

Giữ `tests/waitlist-schema.test.js` trong `npm test`. Ca `closed_reason` và bốn ca song song là phần dễ gãy nếu ai sửa CHECK hoặc bỏ `where` của chỉ mục. Không tách file này ra khỏi lệnh test: nó là bằng chứng duy nhất cho ba bảng mới. Giữ `--test-concurrency=1` khi còn hai file cùng xóa một cơ sở dữ liệu.

Khi T03 và các task sau thêm câu tiếng Việt cho vi phạm chỉ mục, thêm ca HTTP lúc đó. Không dùng 36 ca này để kết luận các ca đó đã xong.

## Việc còn mở

Ngoài phần đã bàn giao: repository, luật ghi, hợp đồng, giao diện, và ca T20–T34. Trong phần đã bàn giao mà chưa chạy thử: `delete` một bệnh nhân đang có dòng chờ. DDL không có `on delete`. Việc này không thành lỗi, vì chưa có lần chạy nào cho thấy `CASCADE` đã bị ghi vào mã.

## Duyệt

Người phân tích, 2026-12-09.

- [x] File này không kết luận phát hành, cũng không kết luận sẵn sàng cho bước tiếp. Việc đó thuộc D4.
- [x] Không có lỗi mở. Lỗi đã sửa được ghi kèm quy tắc lời 5 và mức của nó lúc còn sống: nếu không sửa, một đề xuất đóng không có lý do vẫn nằm trong bảng, tức là chỗ lưu không thực thi quy tắc đã chốt. Mức đó là Cao đối với đúng quy tắc ấy. Nó đã được sửa và đã được chạy lại.
- [x] Không có lỗi Critical hoặc Cao nào còn thiếu hướng xử lý.

**Quyết định:** chốt D3.
