const test = require('node:test');
const assert = require('node:assert');
const { tasks } = require('../src/tasks');
const { renderTabs } = require('../src/tabs');
test('phần D: đang chọn thẻ Tất cả', () => {
  assert.strictEqual(renderTabs(tasks, 'all'), '[Tất cả (6)] · Đang làm (5) · Đã xong (1)');
});
test('phần D: đang chọn thẻ Đã xong', () => {
  assert.strictEqual(renderTabs(tasks, 'done'), 'Tất cả (6) · Đang làm (5) · [Đã xong (1)]');
});
