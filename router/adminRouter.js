// Import necessary modules
const express = require('express');
const adminRouter = express.Router();

// Import models
const User = require('../models/users');
const tasks = require('../models/task-manager');

// Import middleware
const { restrictTo } = require('../middlewares/users');

// Import controllers for handling admin updates
const { handleChangeAdminPassword, handleChangeAdminUsername } = require('../controllers/users');

/**
 * Route: GET '/'
 * Description: Main admin dashboard route.
 * Retrieves all users and tasks, handles pagination and filtering by task status.
 */
adminRouter.get('/', async (req, res) => {
    try {
        // Fetch all tasks and users from the database
        const userTasks = await tasks.find({});
        const users = await User.find({});

        // Calculate total number of pages (15 users per page)
        let skip = 0, limit = 15;
        const totalPages = Math.ceil(users.length / 15);

        // Get query parameters from URL
        const page = parseInt(req.query.page); // Current page number
        const filter = req.query.filter; // Task status filter

        // Filter tasks by status if filter is provided
        const filteredTasks = userTasks.filter((task) => task.status == filter);
        // Handle filtering by task status
        if (filter) {
            if (filter === "all") {
                // If filter is 'all', show all tasks
                return res.render('admin', { users, userTasks});
            }

            if (filteredTasks.length > 0) {
                // If there are tasks with the filtered status
                return res.render('admin', { users, userTasks, filteredTasks });
            } else {
                // No tasks found for the given status
                return res.render('admin', { message: `Not ${filter} status tasks added` });
            }
        }

        // Handle pagination if page query is provided
        if (page) {
            skip = (page - 1) * limit; // Calculate starting index
            limit = (limit * page); // Calculate ending index
            const extractUsers = users.slice(skip, limit); // Get users for current page

            return res.render('admin', {
                users,
                totalPages,
                extractUsers,
                skip,
                page,
                next: page + 1,
                prev: page - 1
            });
        } else {
            // If no filter or pagination, render all users and tasks
            return res.render('admin', { users, totalPages, userTasks});
        }
    } catch (err) {
        console.log('Error: ', err);
    }
});

/**
 * Route: GET '/setting/:name'
 * Description: Admin settings page for updating username or password.
 * Access: Restricted to ADMIN users.
 */
adminRouter.get('/setting/:name', restrictTo(['ADMIN']), async (req, res) => {
    try {
        const { name } = req.params; // Extract parameter (username or password)

        if (name === 'username') {
            console.log(name);
            // Render page to change username
            return res.render('admin-setting', { username: name });
        } else {
            // Render page to change password
            return res.render('admin-setting', { password: name });
        }
    } catch (err) {
        console.log("Error: ", err);
    }
});

/**
 * Route: POST '/change-password'
 * Description: Handle admin password change
 * Access: Restricted to ADMIN users.
 */
adminRouter.post('/change-password', restrictTo(['ADMIN']), handleChangeAdminPassword);

/**
 * Route: POST '/change-username'
 * Description: Handle admin username change
 * Access: Restricted to ADMIN users.
 */
adminRouter.post('/change-username', restrictTo(['ADMIN']), handleChangeAdminUsername);

// Export the router to be used in main app
module.exports = { adminRouter };
