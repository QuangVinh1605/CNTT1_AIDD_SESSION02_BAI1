# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Vinh Nguyen
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ bổ sung chuỗi hướng dẫn; `node todo.js abc` in đủ `delete <số> | clear` và thoát mã `1` |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Đăng ký hai lệnh mới gọi `tasks.removeTask` và `tasks.clearDone`, không đụng các lệnh cũ | `git show HEAD -- todo.js`: chỉ thêm 2 dòng vào object `commands` |
| `src/store.js` dòng 4–5 (`DATA_FILE = 'todos.json'`) | Sửa | Đổi đường dẫn tuyệt đối sang `'todos.json'` ngoài phạm vi yêu cầu; chạy từ thư mục khác sẽ đọc/ghi sai nơi theo `process.cwd()`, vi phạm `HOP_DONG.md` | `git show HEAD -- src/store.js`; chạy từ thư mục cha `node todo-ai/todo.js add "Tu thu muc cha"` tạo `todos.json` ở thư mục cha; `node ../chay_test.js`: `not ok 8 - 0.8`. Đã khôi phục bằng `git restore --source=HEAD~1 src/store.js` |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs');`) | Loại bỏ | Agent thêm `fs` chỉ để gọi `fs.writeJsonSync` không tồn tại; lưu tệp phải đi qua `store.save` | `git show HEAD -- src/tasks.js`: dòng `+const fs = require('node:fs');` không cần thiết sau khi dùng `store.save` |
| `src/tasks.js` dòng 55–61 (`removeTask`) | Sửa | Dùng `Number(idText)` không qua `parseId` và không kiểm `index === -1`; khi sai/thiếu/không có số, `splice(-1, 1)` xóa nhầm việc cuối cùng và thoát mã `0` | `node todo.js delete 9` (khi có `#1`, `#2`) in `Đã xóa #2: B`, thoát `0`; `node todo.js delete` xóa tiếp `#1`, thoát `0`; `node ../chay_test.js`: `not ok 21 - 3.2`, `not ok 22 - 3.3`, `not ok 23 - 3.4` |
| `src/tasks.js` dòng 64–66, 68 (`clearDone` phần lọc, giữ `nextId`, chuỗi trả về) | Giữ | Lọc `!t.done` giữ đúng các việc chưa xong, đếm `removed`, giữ nguyên `nextId` không dùng lại số cũ và trả về đúng số việc đã xóa | `git show HEAD -- src/tasks.js`; sau khi sửa dòng ghi tệp, `node ../chay_test.js` qua cả 3 test `4.1`, `4.2`, `4.3` |
| `src/tasks.js` dòng 67 (`fs.writeJsonSync(...)`) | Sửa | `fs.writeJsonSync` là hàm của gói ngoài `fs-extra`, không có trong `node:fs` của Node, gây `TypeError` và thoát `1` khi chạy `clear`; thay bằng `store.save({ ...data, tasks: remaining })` | `node -e "console.log('writeJsonSync:', typeof require('node:fs').writeJsonSync)"` in `writeJsonSync: undefined`; `node todo.js clear` ném `TypeError: fs.writeJsonSync is not a function`; `node ../chay_test.js`: `not ok 26..28` |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Export thêm `removeTask, clearDone`, giữ nguyên các hàm cũ | `git show HEAD -- src/tasks.js`: chỉ thêm hai tên hàm vào `module.exports` |
