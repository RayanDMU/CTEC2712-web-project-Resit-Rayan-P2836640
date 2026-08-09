// ---------------------------------------------------------
// MODEL
// Responsible for the application's data and business logic.
// In a real app this would talk to a database. Here we use a
// simple in-memory array so the whole project stays easy to
// run and explain in a short video.
// ---------------------------------------------------------

let tasks = [
  { id: 1, title: 'Design notebook cover', priority: 'high', done: false },
  { id: 2, title: 'Laser engrave keychain sample', priority: 'medium', done: false },
  { id: 3, title: 'Reply to Al Ain Municipality email', priority: 'high', done: true },
  { id: 4, title: 'Order UV flatbed ink', priority: 'low', done: false }
];

let nextId = 5;

function getAll() {
  return tasks;
}

function getById(id) {
  return tasks.find(t => t.id === Number(id));
}

function create({ title, priority }) {
  const newTask = {
    id: nextId++,
    title: title,
    priority: priority || 'medium',
    done: false
  };
  tasks.push(newTask);
  return newTask;
}

function toggleDone(id) {
  const task = getById(id);
  if (task) task.done = !task.done;
  return task;
}

function update(id, { title, priority }) {
  const task = getById(id);
  if (!task) return null;
  if (title !== undefined) task.title = title;
  if (priority !== undefined) task.priority = priority;
  return task;
}

function remove(id) {
  const before = tasks.length;
  tasks = tasks.filter(t => t.id !== Number(id));
  return tasks.length < before; // true if something was deleted
}

module.exports = { getAll, getById, create, toggleDone, update, remove };
