const test = require('node:test');
const assert = require('node:assert');
const { weeklyReport } = require('../src/report');

const TODAY = '2026-12-07';
const fixtures = [
  { id: 1, title: 'A', done: true,  due: '2026-12-04' },
  { id: 2, title: 'B', done: false, due: '2026-12-05' },
  { id: 3, title: 'C', done: true,  due: '2026-12-01' },
  { id: 4, title: 'D', done: false, due: '2026-12-07' },
  { id: 5, title: 'E', done: false, due: '2026-12-09' },
  { id: 6, title: 'F', done: false, due: null },
  { id: 7, title: 'G', done: true,  due: null },
];

function copy() {
  return fixtures.map((task) => ({ ...task }));
}

test('báo cáo đếm tổng và số đã xong', () => {
  const report = weeklyReport(copy(), TODAY);
  assert.strictEqual(report.total, 7);
  assert.strictEqual(report.done, 3);
});

test('báo cáo đếm quá hạn chỉ ở việc chưa xong', () => {
  const report = weeklyReport(copy(), TODAY);
  assert.strictEqual(report.overdue, 1);
});

test('báo cáo đếm chưa có hạn chỉ ở việc chưa xong', () => {
  const report = weeklyReport(copy(), TODAY);
  assert.strictEqual(report.noDue, 1);
});

test('việc gần nhất là việc chưa xong có hạn sớm nhất từ hôm nay', () => {
  const report = weeklyReport(copy(), TODAY);
  assert.strictEqual(report.next.id, 4);
});

test('báo cáo không làm đổi thứ tự danh sách gốc', () => {
  const input = copy();
  weeklyReport(input, TODAY);
  assert.deepStrictEqual(input.map((task) => task.id), [1, 2, 3, 4, 5, 6, 7]);
});

test('dòng báo cáo có đủ bốn số', () => {
  const report = weeklyReport(copy(), TODAY);
  assert.match(report.line, /Tổng: 7/);
  assert.match(report.line, /Xong: 3/);
  assert.match(report.line, /Quá hạn: 1/);
  assert.match(report.line, /Chưa hạn: 1/);
  assert.match(report.line, /Gần nhất: D/);
});
