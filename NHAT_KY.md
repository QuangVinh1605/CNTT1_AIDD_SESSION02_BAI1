# Nhật ký chỗ hỏng: app Todo làm bằng chế độ lập kế hoạch (Plan mode)

Mức AI: AI-2 (lập kế hoạch trước khi sửa mã, ghi nhật ký).

- Họ tên: Vinh Nguyen
- Lớp: ... (tự điền trước khi nộp)
- Bản Claude Code (`claude --version`): Không cài đặt (`claude` chưa có trong PATH; thực hiện bằng Antigravity theo quy trình lập kế hoạch trước khi sửa mã)
- Chế độ đã dùng: Lập kế hoạch trước khi sửa mã (Plan-first, đối chiếu `HOP_DONG.md` trước khi viết mã và duyệt từng bước)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước: dùng `path.join(__dirname, 'todos.json')` để chạy từ thư mục khác, kiểm tên rỗng/chỉ khoảng trắng bằng `.trim()`, kiểm số nguyên dương bằng `parsePositiveId`, và chỉ dùng mô-đun có sẵn của Node | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`; chạy tay `list`, `add`, `done 2`, `done 9` (thoát `1`) đúng `HOP_DONG.md` | Giữ: kế hoạch khớp đủ yêu cầu `HOP_DONG.md` ngay từ lượt đầu |
| 1 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước: tái sử dụng `parsePositiveId`, kiểm tra tên mới rỗng/chỉ khoảng trắng trước khi mở ghi tệp, giữ nguyên `id` và `done` | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; chạy tay `rename 1`, `rename 2`, `list` giữ nguyên `[ ]` và `[x]` | Giữ: chỉ bổ sung nhánh `rename` và câu hướng dẫn, không ảnh hưởng lần 0 |
| 2 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước: đối chiếu ngày không có thật (`2026-02-30`) bằng vòng kiểm `Date.UTC`, giữ chuỗi `YYYY-MM-DD` nguyên vẹn tránh lệch múi giờ, từ chối thiếu ngày sau `--due` | `node todo.js add "In tài liệu" --due 2026-02-30` thoát `1`; `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` | Giữ: kế hoạch xử lý trước lỗi ngày ảo và múi giờ nên qua ngay lượt đầu |
| 3 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước: dùng `parsePositiveId` và kiểm `index === -1` (tránh `splice(-1, 1)` xóa nhầm việc cuối), đồng thời giữ nguyên `nextId` không tái sử dụng số | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; chạy tay `delete 2` lần 2 và `delete abc` thoát `1`, việc mới mang `#4` | Giữ: kế hoạch chặn trước lỗi `index === -1` và giữ đúng quy tắc số của việc |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (`todo.js`) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 (`todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
