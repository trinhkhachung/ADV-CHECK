const { formatDue } = require('./format');

function formatTask(task, index) {
  const box = task.done ? '[x]' : '[ ]';
  return `${index + 1}. ${box} ${task.title} (${formatDue(task)})`;
}

function renderList(tasks) {
  const header = '== DANH SÁCH VIỆC ==';
  return [header, ...tasks.map(formatTask)].join('\n');
}

module.exports = { renderList, formatTask };
