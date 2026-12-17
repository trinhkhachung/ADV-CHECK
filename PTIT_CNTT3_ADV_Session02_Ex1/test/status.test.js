const test = require('node:test');
const assert = require('node:assert');
const { tasks } = require('../src/tasks');
const { filterByStatus } = require('../src/filters');
const ids = r => r.map(t => t.id).join(',');
test('phần A: lọc việc đã xong', () => {
  assert.strictEqual(ids(filterByStatus(tasks, 'done')), 'T3');
});
test('phần A: lọc việc đang làm, giữ thứ tự', () => {
  assert.strictEqual(ids(filterByStatus(tasks, 'active')), 'T1,T2,T4,T5,T6');
});
test('phần A: lọc tất cả, danh sách gốc vẫn đủ 6 việc', () => {
  assert.strictEqual(ids(filterByStatus(tasks, 'all')), 'T1,T2,T3,T4,T5,T6');
  assert.strictEqual(tasks.length, 6);
});
