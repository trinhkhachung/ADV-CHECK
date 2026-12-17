const { loadTasks } = require('./tasks');
const { renderList } = require('./render');

const tasks = loadTasks();
console.log(renderList(tasks));
