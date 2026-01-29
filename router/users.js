// Import Express framework
const express = require('express');

// Import controller functions for user operations
const {
  handleUserSignup,
  handleUserSignin,
  handleUserUpdate,
  handleUserDelete
} = require('../controllers/users');

// Import controller functions for task operations
const {
  handleAddTask,
  handleUpdateTask,
  handleDeleteTask
} = require('../controllers/addTasks');

// Create a router instance from Express
const userRouter = express.Router();

/* ==============================
   USER ROUTES
   ============================== */

// Route for user signup
// Method: POST
// URL: /signup
// Controller: handleUserSignup
userRouter.post('/signup', handleUserSignup);

// Route for user signin
// Method: POST
// URL: /signin/:checked
// Controller: handleUserSignin
userRouter.post('/signin/:checked', handleUserSignin);

// Route to update user details
// Method: GET
// URL: /update/:user
// Controller: handleUserUpdate
userRouter.get('/update/:user', handleUserUpdate);

// Route to delete a user
// Method: GET
// URL: /delete/:id
// Controller: handleUserDelete
userRouter.get('/delete/:id', handleUserDelete);

/* ==============================
   TASK ROUTES
   ============================== */

// Route to add a new task
// Method: POST
// URL: /add-task
// Controller: handleAddTask
userRouter.post('/add-task', handleAddTask);

// Route to update an existing task
// Method: POST
// URL: /update-task/:id
// Controller: handleUpdateTask
userRouter.post('/update-task/:id', handleUpdateTask);

// Route to delete a task
// Method: GET
// URL: /delete-task/:id
// Controller: handleDeleteTask
userRouter.get('/delete-task/:id', handleDeleteTask);

/* ==============================
   PAGE RENDER ROUTES
   ============================== */

// Route to render the login page
// Method: GET
// URL: /login
userRouter.get('/login', async (req, res) => {
  return res.render('signin');
});

// Route to render the signup page
// Method: GET
// URL: /create-account
userRouter.get('/create-account', (req, res) => {
  return res.render('signup');
});

// Export the userRouter for use in other parts of the application
module.exports = { userRouter };
