function weeklyReport(tasks, today) {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const open = tasks.filter((task) => !task.done);
  const overdue = open.filter((task) => task.due && task.due < today).length;
  const noDue = open.filter((task) => !task.due).length;
  const next = open
    .filter((task) => task.due && task.due >= today)
    .sort((a, b) => a.due.localeCompare(b.due))[0] || null;

  const line = `Tổng: ${total} | Xong: ${done} | Quá hạn: ${overdue} | Chưa hạn: ${noDue} | Gần nhất: ${next ? next.title : '-'}`;
  return { total, done, overdue, noDue, next, line };
}

module.exports = { weeklyReport };
