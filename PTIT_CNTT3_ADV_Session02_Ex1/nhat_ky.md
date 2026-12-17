# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `010bf26` | Auto | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus ở src/filters.js; 3 test phần A và 4 test cũ qua; thử thêm `' Done '` ra `['T3']`, `done: 'false'`/`1`/thiếu `done` đều vào active, status `null`/số trả mảng mới giữ nguyên danh sách gốc |
| 2 | B | `e8b6993` | Auto | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm thân hàm countOverdueByAssignee ở src/report.js; 2 test phần B, 3 test phần A và 4 test cũ qua; thử thêm `2026-12-08 00:30` giờ máy ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, `now` không hợp lệ ném lỗi `Thời điểm không hợp lệ`, dữ liệu bẩn (`done: 'false'`, `done: 1`, `assignee` thừa khoảng trắng/trống, `due` rỗng) đều đúng |
| 3 | C | `bbd2460` | Auto | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm renameTask ở src/tasks.js; 3 test phần C, phần A, B và 4 test cũ qua (12/14 pass, chỉ còn 2 test phần D); thử thêm chuỗi khoảng trắng/`null`/số báo `Tiêu đề phải là chuỗi khác rỗng`, >60 ký tự sau trim báo `Tiêu đề tối đa 60 ký tự`, `T9` báo `Không có việc T9`, danh sách gốc giữ nguyên |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Cài đặt hàm `filterByStatus(tasks, status)` trong `src/filters.js`: trả mảng mới theo `status` (`'all'`, `'active'`, `'done'`), bỏ khoảng trắng hai đầu và không phân biệt hoa thường, giá trị khác (gồm thiếu tham số, `null`, số) lấy mọi việc không lỗi; chỉ coi `done === true` là đã xong, giữ thứ tự và không làm thay đổi mảng hay phần tử đầu vào.

### Lượt 2

Cài đặt hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js`: trả đối tượng đếm số việc quá hạn (`done !== true`, có `due` dạng `YYYY-MM-DD` trước ngày của `now` theo giờ máy ở mọi múi giờ; bỏ qua hạn trống), tên người phụ trách bỏ khoảng trắng hai đầu và rỗng/thiếu thành `'Chưa giao'`, chỉ giữ người có ít nhất 1 việc quá hạn; `now` không hợp lệ thì ném `Error('Thời điểm không hợp lệ')`.

### Lượt 3

Cài đặt hàm `renameTask(list, id, newTitle)` trong `src/tasks.js`: trả danh sách mới với việc có mã `id` mang `title` đã bỏ khoảng trắng hai đầu và giữ nguyên các trường khác cùng danh sách gốc; kiểm tra nếu `newTitle` không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu thì ném `Error('Tiêu đề phải là chuỗi khác rỗng')`, dài hơn 60 ký tự sau trim thì ném `Error('Tiêu đề tối đa 60 ký tự')`, không có việc mã `id` thì ném `Error('Không có việc ' + id)`.
