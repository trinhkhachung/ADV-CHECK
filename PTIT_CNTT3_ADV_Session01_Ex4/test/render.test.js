const test = require('node:test');
const assert = require('node:assert');
const { renderList } = require('../src/render');

test('renderList hiển thị tiêu đề', () => {
  assert.match(renderList([]), /^== DANH SÁCH VIỆC ==$/);
});

test('renderList đánh số và đánh dấu việc đã xong', () => {
  const out = renderList([
    { title: 'A', done: false, due: null },
    { title: 'B', done: true, due: null },
  ]);
  assert.match(out, /^1\. \[ \] A \(chưa có hạn\)$/m);
  assert.match(out, /^2\. \[x\] B \(chưa có hạn\)$/m);
});

test('renderList giữ nguyên thứ tự đầu vào', () => {
  const out = renderList([
    { id: 1, title: 'Zebra', done: false, due: null },
    { id: 2, title: 'Alpha', done: false, due: null },
  ]);
  assert.ok(out.indexOf('Zebra') < out.indexOf('Alpha'));
});
