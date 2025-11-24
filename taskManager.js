let tasks = []; 
let nextId = 1;

function loadTasks() {
  return tasks;
}

function addTask(title) {
  const task = { id: nextId++, title, done: false };
  tasks.push(task);
  return task;
}

function removeTask(id) {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return null;
  return tasks.splice(index, 1)[0];
}

function markDone(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return null;
  task.done = true;
  return task;
}

module.exports = { loadTasks, addTask, removeTask, markDone };
