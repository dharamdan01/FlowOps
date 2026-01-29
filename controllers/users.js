// Import required modules and models
const User = require("../models/users");
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/auth");
const ADMIN = require("../models/admin");
const task = require("../models/task-manager");

/**
 * Handle user signup
 * Creates a new user with role 'NORMAL' and handles duplicate entries for email, name, or password
 */
async function handleUserSignup(req, res) {
  try {
    const { name, email, password } = req.body;

    // Create new user
    await User.create({
      name,
      email,
      password,
      role: "NORMAL",
    });

    // Redirect to login page after successful signup
    return res.redirect("/user/login");
  } catch (err) {
    // Handle duplicate key errors
    if (err.code == 11000) {
      if (Object.keys(err.keyPattern).includes('email')) {
        return res.render("signup", { message: "An account with this email already exists. Please log in or use a different email." });
      } else if (Object.keys(err.keyPattern).includes('name')) {
        return res.render("signup", { message: "This username is already taken. Please choose another one." });
      } else if (Object.keys(err.keyPattern).includes('password')) {
        return res.render("signup", { message: "Password has been used before. Choose a new one." });
      } else {
        console.log("Error: ", err.message);
      }
    } else {
      return res.render("signup", { message: "Internal Server Error" });
    }
  }
}

/**
 * Handle user signin
 * Authenticates a user or admin and sets cookies based on 'remember me' option
 */
async function handleUserSignin(req, res) {
  try {
    let checked = req.params.checked, token;
    const { email, password } = req.body;

    // Find user or admin in the database
    const user = await User.findOne({ email, password });
    const admin = await ADMIN.findOne({ email, password });

    if (!user && !admin) {
      return res.render("signin", { message: "user not exist" });
    } else {
      // Generate token
      if (admin) {
        token = setUser(admin);
      } else {
        token = setUser(user);
      }
    }

    // Set cookie
    if (checked == "false") {
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
    } else {
      const oneMonth = 30 * 24 * 60 * 60 * 1000; // 30 days
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: oneMonth,
      });
    }

    // Redirect to appropriate page
    if (admin) return res.redirect("/admin");
    else return res.redirect("/home");
    
  } catch (err) {
    console.log("Error: ", err.message);
  }
}

/**
 * Handle user update
 * Updates user details and updates the name in all associated tasks
 */
async function handleUserUpdate(req, res) {
  try {
    const user = req.params.user;
    let decoded = decodeURIComponent(user);
    decoded = JSON.parse(decoded);

    // Update user details
    await User.updateOne(
      { email: decoded.email.oldEmail },
      { name: decoded.name, email: decoded.email.newEmail, password: decoded.password }
    );

    // Update all tasks associated with the user
    const tasks = await task.find({ createdBy: decoded.id });
    const tasksId = [];
    tasks.forEach((task) => tasksId.push(task._id));

    await task.updateMany(
      { _id: { $in: tasksId } },
      { $set: { user: decoded.name || user } }
    );

    return res.redirect('/admin');
  } catch (err) {
    // Handle duplicate key errors
    if (err.code == 11000) {
      const users = await User.find({});
      const userTasks = await task.find({});

      if (Object.keys(err.keyPattern).includes('email')) {
        return res.render("admin", { users, userTasks, message: "An account with this email already exists. Please log in or use a different email." });
      } else if (Object.keys(err.keyPattern).includes('name')) {
        return res.render("admin", { users, userTasks, message: "This username is already taken. Please choose another one." });
      } else if (Object.keys(err.keyPattern).includes('password')) {
        return res.render("admin", { users, userTasks, message: "Password has been used before. Choose a new one." });
      } else {
        console.log("Error: ", err.message);
      }
    }

    console.log("Error updating user:", err.message);
  }
}

/**
 * Handle user deletion
 * Deletes user and all tasks created by that user
 */
async function handleUserDelete(req, res) {
  const { id } = req.params;
  try {
    await User.findByIdAndDelete(id);
    await task.deleteMany({ createdBy: id });
    return res.redirect("/admin");
  } catch (err) {
    console.log("Error deleting user:", err.message);
  }
}

/**
 * Handle changing admin password
 * Validates and updates admin password with proper constraints
 */
async function handleChangeAdminPassword(req, res) {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;
    const admin = await ADMIN.findOne({ email: req.user.email });

    // Password length validation
    if (newPassword.length < 8 || confirmPassword.length < 8) {
      return res.render('admin-setting', { message: "Please ensure your password is at least 8 characters long.", password: "password" });
    }

    // Current password validation
    else if (currentPassword != admin.password) {
      return res.render('admin-setting', { message: "The current password you entered is incorrect.", password: "password" });
    }

    // Complexity validation
    else if (!returnValue(newPassword) || !smallCaseValidation(newPassword) || !upperCaseValidation(newPassword) || !numberValidation) {
      return res.render('admin-setting', { message: "Please ensure your password contains a capital letter, a number, and a special character.", password: "password" });
    }

    // Confirm password match
    else if (confirmPassword != newPassword) {
      return res.render('admin-setting', { message: "Passwords do not match. Please try again.", password: "password" });
    }

    // Prevent reuse of old password
    else if (confirmPassword == admin.password) {
      return res.render('admin-setting', { message: "You cannot reuse your existing password. Please choose a new one.", password: "password" });
    }

    // Update password
    else {
      await ADMIN.updateOne({ email: req.user.email }, { password: confirmPassword });
      return res.render('admin-setting', { message: "Your password has been changed successfully.", password: "password" });
    }
  } catch (err) {
    console.log("Error: ", err);
  }
}

/**
 * Handle changing admin username
 * Validates and updates admin username with proper constraints
 */
async function handleChangeAdminUsername(req, res) {
  try {
    const { currentUsername, newUsername } = req.body;
    const admin = await ADMIN.findOne({ email: req.user.email });

    // Username length validation
    if (currentUsername.length < 6 || newUsername.length < 6) {
      return res.render('admin-setting', { message: "Please ensure your username is at least 6 characters long.", username: "username" });
    }

    // Current username validation
    else if (currentUsername != admin.name) {
      return res.render('admin-setting', { message: "The current username you entered is incorrect.", username: "username" });
    }

    // New username character validation
    else if (returnValue(newUsername) || newUsername.includes('@') || !smallCaseValidation(newUsername)) {
      return res.render('admin-setting', { message: "Please ensure your username contains a capital or small letter or number.", username: "username" });
    }

    // Prevent reuse of old username
    else if (newUsername == admin.name) {
      return res.render('admin-setting', { message: "You cannot reuse your existing username. Please choose a new one.", username: "username" });
    }

    // Update username
    else {
      await ADMIN.updateOne({ email: req.user.email }, { name: newUsername });
      return res.render('admin-setting', { message: "Your username has been changed successfully.", username: "username" });
    }
  } catch (err) {
    console.log("Error: ", err);
  }
}

/**
 * Helper function: Checks if string contains forbidden characters
 */
function returnValue(str) {
  const forbidden = [
    "!", "#", "$", "%", "^", "&", "*",
    "(", ")", "_", "+", "-", "=", "{", "}",
    "[", "]", "|", "\\", ":", ";", "\"", "'",
    "<", ">", ",", "?", "/", "~", " "
  ];
  const hasInvalidChar = forbidden.some(char => str.includes(char));
  return hasInvalidChar;
}

/**
 * Helper function: Checks if string contains lowercase letters
 */
function smallCaseValidation(str) {
  const abc = [
    'a','b','c','d','e','f','g','h','i','j',
    'k','l','m','n','o','p','q','r','s','t',
    'u','v','w','x','y','z'
  ];
  const hasInvalidChar = abc.some(char => str.includes(char));
  return hasInvalidChar;
}

/**
 * Helper function: Checks if string contains uppercase letters
 */
function upperCaseValidation(str) {
  const ABC = [
    'A','B','C','D','E','F','G','H','I','J',
    'K','L','M','N','O','P','Q','R','S','T',
    'U','V','W','X','Y','Z'
  ];
  const hasInvalidChar = ABC.some(char => str.includes(char));
  return hasInvalidChar;
}

/**
 * Helper function: Checks if string contains numbers
 */
function numberValidation(str) {
  const numbers = ['0','1','2','3','4','5','6','7','8','9'];
  const hasInvalidChar = numbers.some(char => str.includes(char));
  return hasInvalidChar;
}

// Export all handler functions
module.exports = {
  handleUserSignup,
  handleUserSignin,
  handleUserUpdate,
  handleUserDelete,
  handleChangeAdminPassword,
  handleChangeAdminUsername
};
