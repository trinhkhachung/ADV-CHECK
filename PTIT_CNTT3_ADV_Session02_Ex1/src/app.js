const { tasks } = require('./tasks');
const { renderTitle } = require('./render');
console.log(renderTitle(tasks, new Date()));
console.log('Cập nhật lúc', new Date().toLocaleString('vi-VN'));
