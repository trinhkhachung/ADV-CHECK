const { loadTasks } = require('./src/tasks');
const { renderList } = require('./src/render');
const { weeklyReport } = require('./src/report');

const TODAY = '2026-12-07';
const tasks = loadTasks();
const before = tasks.map((task) => task.id).join(',');

const report = weeklyReport(tasks, TODAY);
const after = tasks.map((task) => task.id).join(',');

console.log('--- dòng báo cáo ---');
console.log(report.line);
console.log('--- thứ tự danh sách gốc ---');
console.log('trước:', before);
console.log('sau  :', after);
console.log(before === after ? 'OK: danh sách gốc không đổi' : 'HỎNG: báo cáo làm đổi thứ tự danh sách gốc');
console.log('--- 4 dòng đầu màn hình lịch sử ---');
console.log(renderList(tasks).split('\n').slice(0, 4).join('\n'));
