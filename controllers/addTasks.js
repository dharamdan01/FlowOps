// Import required modules
const task = require('../models/task-manager'); // Task model
const User = require('../models/users');        // User model
const mongoose = require('mongoose');           // Mongoose for ObjectId and DB operations

/**
 * Handle adding a new task
 * @param {Object} req - Request object containing user info and task details
 * @param {Object} res - Response object to render pages or redirect
 */
async function handleAddTask(req, res) {
    // Fetch current logged-in user
    const user = await User.findById(req.user.id);

    try {
        // Generate a new unique task ID
        const id = new mongoose.Types.ObjectId();

        // Destructure task details from request body
        const { description, status } = req.body;
        console.log(status);
        let { title } = req.body;

        // Fetch all tasks created by this user
        const usertasks = await task.find({ createdBy: user.id });

        // Check if a task with the same title (ignoring spaces and case) already exists
        const sameTaskTitle = usertasks.find(
            (task) => task.title.split(" ").join("").toLowerCase() === title.split(" ").join("").toLowerCase()
        );

        // If a task with the same title exists, render home page with error message
        if (usertasks.length > 0 && sameTaskTitle != undefined) {
            return res.render('home', {
                user: user,
                taskAction: "Add Task",
                message: "Already task added with provided title"
            });
        } else {
            // Otherwise, create the new task
            await task.create({
                _id: id,
                title: title,
                description: title,
                status: status,
                createdBy: user.id,
                user: user.name,
            });

            // Update the user's task list in User collection
            await User.findByIdAndUpdate(
                user.id,
                {
                    $push: { usertasks: { _id: id, title: title, description: description, status: status } },
                    taskAdded: true,
                    taskUpdated: false
                }
            );

            // Redirect to home page after successful addition
            return res.redirect('/home');
        }
    } catch (err) {
        console.log("Error Code: ", err.code);
        console.log("Error Message: ", err.message);
    }
}

/**
 * Handle updating an existing task
 * @param {Object} req - Request object containing task ID and updated details
 * @param {Object} res - Response object to render pages or redirect
 */
async function handleUpdateTask(req, res) {
    try {
        const taskId = req.params.id; // Get task ID from route parameters
        const { title, description, status } = req.body; // Get updated details
        const user = await User.findById(req.user.id); // Fetch current user

        // Fetch all tasks created by this user
        let usertasks = await task.find({ createdBy: user.id });

        // Exclude the task being updated from the list
        const filteredTasks = usertasks.filter((task) => task._id != taskId);

        // Check if another task has the same title
        const sameTaskTitle = filteredTasks.find(
            (task) => task.title.split(" ").join("").toLowerCase() === title.split(" ").join("").toLowerCase()
        );

        // Fetch the task being updated
        const sameTask = await task.findById(taskId);

        // If a task with the same title exists, show error message
        if (sameTaskTitle) {
            return res.render('home', {
                user: user,
                taskAction: "Add Task",
                message: "Already task added with provided title"
            });
        }
        // If the task details are exactly the same as before, show error message
        else if (validateTaskDetails(sameTask, title, description, status)) {
            return res.render('home', {
                user: user,
                taskAction: "Add Task",
                message: "Already task added with provided details"
            });
        } else {
            // Update the task in Task collection
            await task.findByIdAndUpdate(taskId, {
                $set: { title: title, description: description, status: status }
            });

            // Update the task in User collection's usertasks array
            await User.findByIdAndUpdate(
                user.id,
                {
                    $set: {
                        "usertasks.$[task].title": title,
                        "usertasks.$[task].description": description,
                        "usertasks.$[task].status": status,
                        taskUpdated: true,
                    }
                },
                {
                    arrayFilters: [{ "task._id": taskId }],
                    new: true
                }
            );

            // Redirect to home page after successful update
            return res.redirect("/home");
        }
    } catch (err) {
        console.log("Error: ", err.message);
    }
}

/**
 * Handle deleting a task
 * @param {Object} req - Request object containing task ID
 * @param {Object} res - Response object to redirect
 */
async function handleDeleteTask(req, res) {
    try {
        // Delete task from Task collection
        await task.findByIdAndDelete(req.params.id);

        // Remove task from user's task list in User collection
        await User.findByIdAndUpdate(
            req.user.id,
            {
                $pull: {
                    usertasks: { _id: new mongoose.Types.ObjectId(req.params.id) }
                }
            },
            { new: true }
        );

        // Redirect to home page after deletion
        return res.redirect(`/home`);
    } catch (err) {
        console.log(err.message);
    }
}

/**
 * Validate if the task details are identical to the current task
 * @param {Object} updateTask - Current task object from DB
 * @param {string} title - Updated title
 * @param {string} description - Updated description
 * @param {string} status - Updated status
 * @returns {boolean} - True if details match exactly, else false
 */
function validateTaskDetails(updateTask, title, description, status) {
    updateTask.title = updateTask.title.split(" ").join("").toLowerCase();
    updateTask.description = updateTask.description.split(" ").join("").toLowerCase();
    title = title.split(" ").join("").toLowerCase();
    description = description.split(" ").join("").toLowerCase();

    if (updateTask.title === title && updateTask.description === description && updateTask.status === status) {
        return true;
    } else return false;
}

// Export the task handler functions
module.exports = { handleAddTask, handleUpdateTask, handleDeleteTask };
