const test = require('node:test');
const assert = require('node:assert');
const { tasks } = require('../src/tasks');
const { countOverdueByAssignee } = require('../src/report');
test('phần B: 09:00 ngày 07/12', () => {
  assert.deepStrictEqual(countOverdueByAssignee(tasks, new Date(2026, 11, 7, 9, 0)), { Nam: 2, 'Chưa giao': 1 });
});
test('phần B: 09:00 ngày 08/12, thêm việc của Linh', () => {
  assert.deepStrictEqual(countOverdueByAssignee(tasks, new Date(2026, 11, 8, 9, 0)), { Nam: 2, Linh: 1, 'Chưa giao': 1 });
});
