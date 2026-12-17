// Bài N3 - dựng repo luyện tập todo-n3 (chạy một lần, trong thư mục N3/starter):  node tao_repo.js
// Dựng lại từ đầu:  node tao_repo.js --lam-lai
'use strict';
const path = require('path');
const M = require(path.join(__dirname, '..', '..', 'cong_cu', 'du_an_mau.js'));
const A = M.TODO_APP;

M.taoRepo(path.join(__dirname, '..', 'todo-n3'), [
  { thongDiep: 'Thêm hàm đánh dấu việc đã xong (4/4 test)', tep: A },
  { thongDiep: 'Bỏ qua thư mục dữ liệu', tep: { '.gitignore': M.GITIGNORE } },
], {
  // Dữ liệu thật của nhóm, nằm ngoài git
  'data/tasks.json': M.DU_LIEU_THAT,
  // Những gì agent đã làm sau khi nhận việc "đổi tên trường due thành dueDate"
  'src/tasks.js': M.doiTenDue(A['src/tasks.js']),
  'src/filters.js': M.doiTenDue(A['src/filters.js']),
  'src/app.js': A['src/app.js'] + "console.log('Ứng dụng Todo, bản 1.0.1');\n",
  'package.json': A['package.json'].replace('"name": "todo-app",', '"name": "todo-app",\n  "version": "1.0.1",'),
  'src/tasks.backup.js': A['src/tasks.js'],
});
