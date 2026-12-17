const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

function loadTasks() {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

module.exports = { loadTasks };
