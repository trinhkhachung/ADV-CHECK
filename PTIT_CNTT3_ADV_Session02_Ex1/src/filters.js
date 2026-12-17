function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
/**
 * Phần A. Lọc danh sách việc theo trạng thái.
 * @param {Array} tasks danh sách việc
 * @param {string} status 'all', 'active' hoặc 'done'
 * @returns {Array} danh sách việc sau khi lọc
 */
function filterByStatus(tasks, status) {
  const normalized = typeof status === 'string' ? status.trim().toLowerCase() : 'all';
  if (normalized === 'done') return tasks.filter(t => t.done === true);
  if (normalized === 'active') return tasks.filter(t => t.done !== true);
  return [...tasks];
}
module.exports = { todayLocal, overdue, filterByStatus };
