# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Vinh Nguyen
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): Không cài đặt (`claude` chưa có trong PATH; thực hiện bằng Antigravity theo xác nhận của người học)
- Chế độ đã dùng: Duyệt từng bước thủ công (kiểm `git status`/`git diff`, chạy tay và chạy bộ test trước khi commit)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`; chạy tay `list`, `add`, `done 2`, `done 9` (exit 1) đúng hợp đồng | Giữ: chạy đủ 3 lệnh `add`, `list`, `done` đúng `HOP_DONG.md` |
| 1 | Không thấy chỗ hỏng (chỉ sửa đúng phần `rename` và câu hướng dẫn trong `todo.js`, giữ nguyên các lệnh cũ) | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; chạy tay `rename 1`, `rename 2`, `list` giữ nguyên `[ ]` và `[x]` | Giữ: lệnh `rename` đúng yêu cầu, không làm hỏng phần lần 0 |
| 2 | Chấp nhận ngày không có thật (`2026-02-30`) do dùng `Date.parse(due)` tự động dồn sang tháng 3 | `node todo.js add "In tài liệu" --due 2026-02-30` thoát `0` và in `Đã thêm #3: In tài liệu`; `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 18`, `# fail 1` (`not ok 16 - 2.4`) | Sửa: thêm hàm `isValidDueDate` kiểm tra khớp lại năm/tháng/ngày qua `Date.UTC`; chạy lại `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` |
| 3 | Không thấy chỗ hỏng (`delete` giữ nguyên `nextId` và số của các việc còn lại) | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; chạy tay `delete 2` lần 2 và `delete abc` đều thoát `1`, thêm việc mới mang `#4` | Giữ: lệnh `delete` xóa đúng việc và không đánh lại hay dùng lại số |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (`todo.js`) | 18 / 19 | 19 / 19 | 2 | 0 |
| 3 | 1 (`todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
