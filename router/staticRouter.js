// Importing required modules
const express = require('express');
const staticRouter = express.Router(); // Creating a router for static routes
const task = require('../models/task-manager'); // Task model
const { restrictToLoggedOut, restrictTo } = require('../middlewares/users'); // Middleware for user access control
const User = require('../models/users'); // User model

// Route: GET '/' - Home page
staticRouter.get('/', async (req, res) => {
    // Add current login time to user's login history
    req.user.loginHistory.push(req.user.loginTime);

    // Remove duplicate entries from login history
    let uniqueHistory = [...new Set(req.user.loginHistory)];

    // Update user's login history in database
    await User.findByIdAndUpdate(req.user.id, { loginHistory: uniqueHistory });

    // Fetch updated user data
    const user = await User.findById(req.user.id);

    // Check if a task was recently added
    if (user?.taskAdded) {
        // Reset taskAdded flag in database
        await User.findByIdAndUpdate(user.id, { taskAdded: false });

        // Render home page with success message for task addition
        return res.render('home', { user: user, taskAction: "Add Task", message: "Task Added Successfully" });
    }
    // Check if a task was recently updated
    else if (user?.taskUpdated) {
        // Reset taskUpdated flag in database
        await User.findByIdAndUpdate(req.user.id, { taskUpdated: false });

        // Render home page with success message for task update
        return res.render('home', { user: user, taskAction: "Add Task", message: "Task Updated Successfully" });
    }
    // If no recent task changes, just render home page normally
    else {
        return res.render('home', { user: user, taskAction: "Add Task" });
    }
});

// Route: GET '/edit/:id' - Edit a specific task
staticRouter.get('/edit/:id', async (req, res) => {
    try {
        const id = req.params.id; // Get task ID from URL
        const user = await User.findById(req.user.id); // Fetch current user
        const userTasks = user.usertasks; // Get user's tasks

        // Find the task with the matching ID
        const task = userTasks.find((task) => JSON.parse(JSON.stringify(task._id)) == id);

        // Render home page with current task details for editing
        return res.render('home', {
            user: user,
            currentTask: task,
            loginTime: user.loginTime,
            taskAction: "Update the Task"
        });
    } catch (err) {
        console.log(err.message); // Log any errors
    }
});

// Route: GET '/logout' - Logout user
staticRouter.get('/logout', restrictToLoggedOut); // Middleware handles logout

// Export the router
module.exports = { staticRouter };
