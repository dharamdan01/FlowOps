// Import the getUser function from the auth service
const { getUser } = require('../service/auth');

/**
 * Middleware to check if a user is logged in.
 * If a valid token exists in cookies, it attaches the user to req.user.
 * Otherwise, req.user remains null.
 */
function restrictToLoggedIn(req, res, next) {
    try {
        // Get token from cookies (if it exists)
        const token = req.cookies?.token;
        
        // Initialize req.user to null
        req.user = null;

        // If token does not exist, proceed to next middleware
        if (!token) {
            return next();
        }

        // Get user from token
        const user = getUser(token);
        req.user = user;

        // Continue to next middleware
        return next();
    } catch (err) {
        // Handle any unexpected errors
        res.status(500).json({ Error: err.message });
    }
}

/**
 * Middleware factory to restrict access based on user roles.
 * @param {Array} roles - Array of allowed roles (e.g., ['admin', 'user'])
 */
function restrictTo(roles) {
    try {
        // Return middleware function
        return function (req, res, next) {
            // If user is not logged in, redirect to login page
            if (!req.user) return res.redirect('/user/login');

            // If user's role is not in the allowed roles, block access
            if (!roles.includes(req.user.role)) return res.end('Unauthorized');

            // If everything is fine, proceed to next middleware
            next();
        };
    } catch (err) {
        // Log any unexpected errors
        console.log("Error: ", err.message);
    }
}

/**
 * Function to handle scenarios where the user should be logged out.
 * Clears cookies and renders the signin page if a user is logged in.
 */
async function restrictToLoggedOut(req, res) {
    // Get token from cookies
    const token = req.cookies?.token;

    // Get user from token (if it exists)
    const user = getUser(token);

    // If token exists, clear cookies and render signin page
    if (token) {
        res.clearCookie('token');
        res.clearCookie('remember');
        return res.render('signin');
    }

    // If user exists without token, still render signin page
    if (user) {
        return res.render('signin');
    }

    // Default: render signin page
    return res.render('signin');
}

// Export all middleware functions
module.exports = { restrictToLoggedIn, restrictToLoggedOut, restrictTo };
