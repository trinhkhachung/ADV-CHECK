const test = require('node:test');
const assert = require('node:assert');
const { tasks, renameTask } = require('../src/tasks');
test('phần C: đổi tên T2, danh sách gốc giữ tên cũ', () => {
  const after = renameTask(tasks, 'T2', 'Họp nhóm sprint 2');
  assert.strictEqual(after.find(t => t.id === 'T2').title, 'Họp nhóm sprint 2');
  assert.strictEqual(tasks.find(t => t.id === 'T2').title, 'Họp nhóm');
});
test('phần C: tiêu đề rỗng thì báo lỗi', () => {
  assert.throws(() => renameTask(tasks, 'T2', ''), { message: 'Tiêu đề phải là chuỗi khác rỗng' });
});
test('phần C: mã không có thì báo lỗi', () => {
  assert.throws(() => renameTask(tasks, 'T9', 'Việc mới'), { message: 'Không có việc T9' });
});
