// ---------------------------------------------------------
// CONTROLLER
// Sits between the routes (HTTP layer) and the model (data
// layer). Each function here handles one specific request,
// decides what HTTP status code to send back, and picks
// which view (template) to render.
// ---------------------------------------------------------

const Task = require('../models/taskModel');

// GET /tasks - show the list of all tasks (200 OK)
function index(req, res) {
  const allTasks = Task.getAll();
  res.status(200).render('index', { tasks: allTasks });
}

// GET /tasks/new - show the form for creating a new task
function newForm(req, res) {
  res.status(200).render('new');
}

// GET /tasks/:id - show a single task (200 OK, or 404 if missing)
function show(req, res) {
  const task = Task.getById(req.params.id);
  if (!task) {
    return res.status(404).render('404', { message: `Task ${req.params.id} not found` });
  }
  res.status(200).render('show', { task });
}

// POST /tasks - create a new task, then redirect (201 concept -> 302 redirect to the new resource)
function create(req, res) {
  const { title, priority } = req.body;

  if (!title || title.trim() === '') {
    // Bad input - 400 Bad Request
    return res.status(400).render('new', { error: 'Title is required' });
  }

  const task = Task.create({ title, priority });
  // Redirect (302) the browser to the new task's own page - this is the
  // "Post/Redirect/Get" pattern, avoiding duplicate form submissions.
  res.redirect(303, `/tasks/${task.id}`);
}

// GET /tasks/:id/edit - show the edit form, pre-filled with current values
function editForm(req, res) {
  const task = Task.getById(req.params.id);
  if (!task) {
    return res.status(404).render('404', { message: `Task ${req.params.id} not found` });
  }
  res.status(200).render('edit', { task });
}

// PUT /tasks/:id - apply an edit and redirect back to the task
function update(req, res) {
  const { title, priority } = req.body;

  if (!title || title.trim() === '') {
    const task = Task.getById(req.params.id);
    return res.status(400).render('edit', { task, error: 'Title is required' });
  }

  const task = Task.update(req.params.id, { title, priority });
  if (!task) {
    return res.status(404).render('404', { message: `Task ${req.params.id} not found` });
  }
  res.redirect(303, `/tasks/${task.id}`);
}

// PUT /tasks/:id/toggle - flip the done state of a task
function toggleDone(req, res) {
  const task = Task.toggleDone(req.params.id);
  if (!task) {
    return res.status(404).render('404', { message: `Task ${req.params.id} not found` });
  }
  res.redirect(303, '/tasks');
}

// DELETE /tasks/:id - remove a task
function destroy(req, res) {
  const deleted = Task.remove(req.params.id);
  if (!deleted) {
    return res.status(404).render('404', { message: `Task ${req.params.id} not found` });
  }
  res.redirect(303, '/tasks');
}

module.exports = { index, newForm, show, create, editForm, update, toggleDone, destroy };
