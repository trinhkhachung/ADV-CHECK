## N3. Giữ phần đúng phạm vi, bỏ phần thừa

- Mức AI: AI-0 (tự dùng git; không nhờ AI)
- Mức: Nâng cao (bắt buộc khi được giao)
- Kiến thức: đọc `git status --short`, `git diff`, khôi phục từng tệp, dữ liệu ngoài git (Lesson 04)

**Bối cảnh.** Từ commit sạch, Nam giao agent đổi tên trường `due` thành `dueDate`. Agent báo 4/4 test qua. Nhưng ngoài việc được giao, nó còn sửa vài chỗ khác và tạo thêm một tệp. Thư mục `data/` chứa danh sách việc thật của nhóm, nằm ngoài git. Chị Linh chỉ nhận đúng phần đổi tên.

**Yêu cầu.** Dựng repo, xem agent đã đổi gì, tự quyết từng tệp giữ hay bỏ. Kết quả cuối: **một** commit mới có thông điệp `Đổi tên trường ngày hạn thành dueDate`, chỉ gồm phần đổi tên; mọi thay đổi khác về như commit trước; không còn tệp thừa; `data/tasks.json` còn nguyên. Ghi vào `tra_loi.md` bảng: tệp, giữ hay bỏ, lý do, lệnh đã dùng.

**Đầu vào.** Trong `N3/starter`, chạy `node tao_repo.js`: được `N3/todo-n3`.

**Đầu ra.** Repo `todo-n3`, `tra_loi.md`. Kết quả mong đợi:

| Lệnh | Thấy |
|---|---|
| `git show --stat HEAD` | 2 tệp: `src/filters.js`, `src/tasks.js` |
| `git status --short --ignored` | chỉ `!! data/` |
| `npm test` | `# tests 4`, `# pass 4` |

**Tự kiểm.** Trong thư mục `N3`, chạy `node kiem_tra.js`. Dựng lại: `node tao_repo.js --lam-lai`.
