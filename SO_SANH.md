# So sánh Vibe coding (`todo-vibe`) và Plan mode (`todo-plan`)

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
|---|---|---|---|
| Số chỗ hỏng | Số dòng Sửa và Quay lui trong nhật ký | 1 | 0 |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 8 (2 + 2 + 2 + 2: `todo.js`, `NHAT_KY.md` mỗi lần) | 8 (2 + 2 + 2 + 2: `todo.js`, `NHAT_KY.md` mỗi lần) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | 8/8, 12/12, 18/19, 25/25 | 8/8, 12/12, 19/19, 25/25 |
| Số lượt gửi cho agent | Bảng số liệu | 5 (1 + 1 + 2 + 1) | 4 (1 + 1 + 1 + 1) |

Ở lần thực hành này, chế độ lập kế hoạch giúp giảm số chỗ hỏng từ 1 (`todo-vibe`) xuống 0 (`todo-plan`) và nâng số test qua ngay ở Lần 2 từ 18/19 lên 19/19 nhờ kiểm tra trước trường hợp ngày không có thật (`2026-02-30`). Nhờ không phát sinh lượt sửa ở Lần 2, tổng số lượt gửi cho agent giảm từ 5 lượt xuống 4 lượt, còn số lần quay lui ở cả hai repo đều bằng 0. Về mức độ gọn của thay đổi, cả hai repo đều ghi nhận tổng 8 tệp bị đổi qua bốn commit (chỉ gồm `todo.js` và `NHAT_KY.md` ở mỗi lần) và đạt 8/8 ở Lần 0, 12/12 ở Lần 1, 25/25 ở Lần 3 ngay từ lượt đầu. Tuy nhiên, kết quả của agent không cố định giữa hai lần chạy, nên chỉ 1 lần so sánh trên 4 câu yêu cầu này chưa đủ để kết luận chung cho mọi tình huống.
