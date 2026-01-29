// Import required modules
const express = require('express');                     // Express framework for server creation
const path = require('path');                           // Node.js module for handling file paths
const cookieParser = require('cookie-parser');          // Middleware to parse cookies
const { connectToMongoDB } = require('./connect');      // Custom function to connect to MongoDB
const { 
    restrictToLoggedIn, 
    restrictToLoggedOut, 
    restrictTo 
} = require('./middlewares/users');                     // Custom middlewares for user access control

// Initialize Express app
const app = express();
const PORT = 5001;                                      // Port on which server will run

// Import route modules
const { staticRouter } = require('./router/staticRouter');  
const { userRouter } = require('./router/users');      
const { adminRouter } = require('./router/adminRouter');  

// ------------------- MIDDLEWARES -------------------

// Middleware to parse URL-encoded data (from forms)
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware to parse cookies in requests
app.use(cookieParser());

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// Set EJS as the templating engine
app.set('view engine', 'ejs');

// Set the directory where view templates are located
app.set('views', path.resolve('./views'));    

// ------------------- DATABASE CONNECTION -------------------

// Connect to MongoDB using custom function
connectToMongoDB("mongodb://127.0.0.1:27017/task-manager-pro", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error(err));

// ------------------- ROUTES -------------------

// Apply middleware to ensure user is logged in for all routes below
app.use(restrictToLoggedIn);

// Route for static pages, accessible to NORMAL users
app.use('/home', restrictTo(["NORMAL"]), staticRouter);

// Routes for user-related actions
app.use('/user', userRouter);

// Routes for admin-related actions, accessible only to ADMIN users
app.use('/admin', restrictTo(['ADMIN']), adminRouter);

// Route for logout, accessible only to logged-out users
app.use('/logout', restrictToLoggedOut);

// ------------------- SERVER LISTEN -------------------

// Start the server and listen on the specified PORT
app.listen(PORT, () => {
    console.log(`Server started at PORT: ${PORT}`);
});
