# WB-1 — Từ SDLC truyền thống sang kỹ thuật phần mềm có AI

> **Buổi:** Day 1 · **Đề:** `doc/wb-doc/WB-1.pdf`
> **Case:** MedBook, chức năng mới *Quản lý linh hoạt danh sách chờ*
> **Phạm vi buổi này:** phân tích và thiết kế quy trình. Không sửa code, không thêm dependency, không đụng 16 endpoint đang chạy.
> **Nguồn sự thật về hệ thống đang chạy:** `context/boi-canh-chung/` (luật HT-BR, khoảng trống HT-GAP, truy vết test). Nguồn sản phẩm: `doc/prod.md`, `doc/data-model.md`, `doc/adr/`.

Buổi 1 hỏi một câu: khi mỗi vai (BA, kiến trúc, lập trình, kiểm thử, tech lead) dùng một AI riêng và các AI không nhớ nhau, thông tin nào phải đi cùng mọi prompt thì chức năng danh sách chờ mới ra đúng, và test cũ vẫn sống.

Bốn tài liệu dưới đây là bốn sản phẩm nộp của Day 1 trong `README.md` của case. Hai activity trong đề nằm trọn trong bốn file này.

| Sản phẩm nộp | File | Activity trong đề |
| --- | --- | --- |
| SDLC Artifact Map | [01-sdlc-artifact-map.md](./01-sdlc-artifact-map.md) | Activity 1 — artifact từng phase, ba thông tin chuyển giao, bốn câu thảo luận |
| AI Opportunity Matrix | [02-ai-opportunity-matrix.md](./02-ai-opportunity-matrix.md) | Activity 2, bước 1 — AI không tham gia / hỗ trợ / tự động |
| Human-AI Responsibility Matrix | [03-human-ai-responsibility-matrix.md](./03-human-ai-responsibility-matrix.md) | Activity 2, bước 2 và 3 — ai làm gì, quyết định nào người phải giữ |
| Future-State Workflow | [04-future-state-workflow.md](./04-future-state-workflow.md) | Activity 2, bước 4 — HITL, HOTL, điều kiện nâng mức tự động, nguyên tắc quản trị |

## Tóm tắt để trình bày (khoảng 5 phút)

**Ba thông tin phải đi xuyên suốt mọi phase**

1. Quy tắc nghiệp vụ có mã, có nguồn quyết định, và được tách khỏi hành vi ngẫu nhiên (HT-BR khác HT-GAP).
2. Tiêu chí chấp nhận Given–When–Then, mỗi tiêu chí truy được về một quy tắc.
3. Ràng buộc thiết kế đang có hiệu lực: 16 endpoint giữ nguyên, chỉ `express` và `pg`, phân lớp, SQL tham số hóa, đổi `slots.status` trong giao dịch có khóa dòng, seed không ghi đè dữ liệu người dùng.

**Ba quyết định luôn do người chịu**

1. Chấp nhận hoặc đổi quy tắc nghiệp vụ.
2. Phê duyệt kiến trúc và mọi thay đổi chạm đặt lịch, hủy lịch, trạng thái slot, hợp đồng API đang chạy.
3. Merge, chấp nhận phiên bản, và triển khai.

**Ba việc luôn Human-in-the-loop:** chốt yêu cầu và tiêu chí; duyệt thiết kế; review rồi mới merge mã đụng luồng cũ.

**Ba việc chuyển sang Human-on-the-loop khi đủ điều kiện:** chạy lint và 14 test cũ; AI gắn cảnh báo trên pull request; sinh bản nháp mô tả từ schema và API đã được duyệt.

**Một câu về MedBook:** đề bài mô tả đổi lịch, thông báo, Admin và luật “một bệnh nhân không đặt hai lịch trùng giờ”. Code không có những thứ đó (HT-GAP-21, HT-GAP-03). AI nào không được đưa hiện trạng này vào prompt sẽ xây một hệ thống khác với hệ thống đang chạy.
