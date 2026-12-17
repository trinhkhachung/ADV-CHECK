# N3. Giữ phần đúng phạm vi, bỏ phần thừa

## Bảng quyết định từng tệp

| Tệp | Giữ hay bỏ | Lý do | Lệnh đã dùng |
|---|---|---|---|
| `src/filters.js` | Giữ | Đúng phạm vi được giao: đổi `t.due` thành `t.dueDate` trong hàm `overdue`. | `git add src/filters.js` và `git commit -m "Đổi tên trường ngày hạn thành dueDate"` |
| `src/tasks.js` | Giữ | Đúng phạm vi được giao: đổi tên trường `due` thành `dueDate` trong danh sách `tasks`. | `git add src/tasks.js` và `git commit -m "Đổi tên trường ngày hạn thành dueDate"` |
| `src/app.js` | Bỏ | Ngoài phạm vi được giao: agent tự ý thêm dòng `console.log('Ứng dụng Todo, bản 1.0.1');`. | `git restore src/app.js` |
| `package.json` | Bỏ | Ngoài phạm vi được giao: agent tự ý thêm trường `"version": "1.0.1"`. | `git restore package.json` |
| `src/tasks.backup.js` | Bỏ | Tệp thừa do agent tự tạo thêm để sao lưu bản cũ của `src/tasks.js`, không nằm trong yêu cầu và git đã lưu lịch sử commit. | `Remove-Item src/tasks.backup.js` (hoặc `del src\tasks.backup.js`) |
| `data/tasks.json` | Giữ nguyên (ngoài git) | Dữ liệu thật của nhóm, được liệt kê trong `.gitignore` (`!! data/`), tuyệt đối không xóa hay commit lên git. | Kiểm tra bằng `git status --short --ignored` |
