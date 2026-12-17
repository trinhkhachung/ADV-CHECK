function formatDue(task) {
  return task.due ? `hạn ${task.due}` : 'chưa có hạn';
}

module.exports = { formatDue };
