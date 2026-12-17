const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false, assignee: 'Nam' },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false, assignee: 'Linh' },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true, assignee: 'Linh' },
  { id: 'T4', title: 'Sửa lỗi đăng nhập', due: '2026-12-04', done: false, assignee: 'Nam' },
  { id: 'T5', title: 'Chuẩn bị demo sprint', due: null, done: false, assignee: 'Nam' },
  { id: 'T6', title: 'Cập nhật bảng màu', due: '2026-12-05', done: false, assignee: null },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
/**
 * Phần C. Đổi tiêu đề của việc có mã id.
 * @param {Array} list danh sách việc
 * @param {string} id mã việc, ví dụ 'T2'
 * @param {string} newTitle tiêu đề mới
 * @returns {Array} danh sách việc sau khi đổi tên
 */
function renameTask(list, id, newTitle) {
  if (typeof newTitle !== 'string') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmed = newTitle.trim();
  if (!trimmed) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (trimmed.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (!list.some(t => t.id === id)) {
    throw new Error(`Không có việc ${id}`);
  }
  return list.map(t => (t.id === id ? { ...t, title: trimmed } : t));
}
module.exports = { tasks, markDone, renameTask };
