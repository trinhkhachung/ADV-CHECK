// Bài N3 - tự kiểm.  Chạy trong thư mục N3:  node kiem_tra.js
// Kiểm repo khác:  node kiem_tra.js duong/dan/todo-n3
'use strict';
const fs = require('fs');
const path = require('path');
let K, M;
try {
  K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js'));
  M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
} catch (e) {
  console.log('Không thấy thư mục cong_cu. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const repo = K.tepBaiLam(__dirname, 'todo-n3');
const k = K.taoBaiKiem('N3', 'Commit đúng phạm vi - kiểm repo ' + path.basename(repo));
const g = lenh => K.chay(lenh, repo);
const doc = t => { const p = path.join(repo, t); return fs.existsSync(p) ? K.chuanDong(fs.readFileSync(p, 'utf8')) : null; };
if (!k.muc('Thư mục là một repo git', K.laRepo(repo), 'Chạy node tao_repo.js trong thư mục starter trước.')) { k.ketLuan(); return; }

const log = g('git log --format=%s').out.trim().split('\n').filter(Boolean);
k.muc('Hai commit cũ còn nguyên, có đúng một commit mới', log.length === 3 &&
  log[1] === 'Bỏ qua thư mục dữ liệu' && log[2] === 'Thêm hàm đánh dấu việc đã xong (4/4 test)', 'git log: ' + log.join(' | '));
k.muc('Commit mới có thông điệp "Đổi tên trường ngày hạn thành dueDate"',
  log.length === 3 && log[0].trim() === 'Đổi tên trường ngày hạn thành dueDate', 'Thông điệp commit mới nhất: ' + (log[0] || ''));
const tepDoi = log.length === 3 ? g('git diff --name-only HEAD~1 HEAD').out.trim().split('\n').filter(Boolean).sort() : [];
k.muc('Commit mới chỉ gồm src/filters.js và src/tasks.js', tepDoi.join(',') === 'src/filters.js,src/tasks.js',
  'Commit mới đổi: ' + (tepDoi.join(', ') || '(không tệp nào)'));
const dungTen = ['src/tasks.js', 'src/filters.js'].filter(t => g(`git show HEAD:${t}`).out.replace(/\r\n/g, '\n') === M.doiTenDue(M.TODO_APP[t]));
k.muc('Trong commit mới, hai tệp đó là đúng bản agent đã đổi tên', dungTen.length === 2,
  'Khác bản agent đã sửa: ' + ['src/tasks.js', 'src/filters.js'].filter(t => !dungTen.includes(t)).join(', '));
const veGoc = ['src/app.js', 'package.json'].filter(t => doc(t) === M.TODO_APP[t]);
k.muc('src/app.js và package.json đã về bản của commit gốc', veGoc.length === 2,
  'Còn khác commit gốc: ' + ['src/app.js', 'package.json'].filter(t => !veGoc.includes(t)).join(', '));
k.muc('Không còn tệp agent tạo thêm (src/tasks.backup.js)', !fs.existsSync(path.join(repo, 'src', 'tasks.backup.js')) &&
  !g('git ls-files').out.includes('tasks.backup.js'), 'Tệp src/tasks.backup.js vẫn còn trong thư mục hoặc trong commit.');
const st = g('git status --short').out.trim();
k.muc('git status --short không in gì', st === '', 'git status --short:\n             ' + st.split('\n').join('\n             '));
k.muc('data/tasks.json (dữ liệu thật, ngoài git) còn nguyên', doc('data/tasks.json') === M.DU_LIEU_THAT,
  'data/tasks.json đã mất hoặc bị đổi. Git không khôi phục được tệp này.');
const t = K.chayTest(repo);
k.muc('npm test: 4 test, 4 qua', t.tests === 4 && t.pass === 4 && t.fail === 0, `tests ${t.tests}, pass ${t.pass}, fail ${t.fail}`);
k.ketLuan();
