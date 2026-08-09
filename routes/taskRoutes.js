// ---------------------------------------------------------
// ROUTES
// This file is the map between an incoming HTTP request
// (a method + a URL path) and the controller function that
// should handle it. Nothing here touches data directly -
// it just wires HTTP onto the controller.
// ---------------------------------------------------------

const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

router.get('/', taskController.index);           // list all tasks
router.get('/new', taskController.newForm);       // show "create task" form
router.post('/', taskController.create);          // handle form submission
router.get('/:id', taskController.show);          // view one task
router.get('/:id/edit', taskController.editForm); // show "edit task" form
router.put('/:id', taskController.update);         // apply an edit
router.put('/:id/toggle', taskController.toggleDone); // mark done/undone
router.delete('/:id', taskController.destroy);     // delete a task

module.exports = router;
