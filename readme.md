# FlowOps 🚀

A full-featured Task Management System built with **Node.js, Express, MongoDB, and EJS**. This application provides a robust platform for users to manage their daily tasks and includes a dedicated Admin Dashboard for user and content management.


## 📋 Table of Contents
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Features

### 👤 User Features
*   **Secure Authentication**: Signup/Login system with JWT (JSON Web Tokens) and secure cookies.
*   **Task Management**: Create, Read, Update, and Delete (CRUD) personal tasks.
*   **Task Status Tracking**: Categorize tasks as Pending, In Progress, or Completed.
*   **Login History**: Track recent login timestamps for security awareness.
*   **Remember Me**: "Remember Me" functionality for persistent sessions (30 days).
*   **Input Validation**: Strong validation for usernames, emails, and passwords on both client and server sides.

### 🛡️ Admin Features
*   **Dashboard**: Comprehensive view of all registered users and tasks.
*   **User Management**: View, Edit, and Delete user accounts directly from the dashboard.
*   **Task Filtering**: Filter tasks by status (Pending, In Progress, Completed).
*   **Pagination**: Efficiently manage large lists of users with built-in pagination.
*   **Admin Settings**: securely change admin credentials (username/password).

---

## 💻 Tech Stack

*   **Frontend**: EJS (Embedded JavaScript), CSS3, Vanilla JavaScript.
*   **Backend**: Node.js, Express.js.
*   **Database**: MongoDB (Mongoose ODM).
*   **Authentication**: JWT (jsonwebtoken), Cookie Parser.
*   **Utilities**: UUID, Nodemon (dev).

---

## 🚀 Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/dharamdan01/FlowOps
    cd FlowOps
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Set Up MongoDB**
    Ensure you have MongoDB installed locally or have a MongoDB Atlas connection string ready. The default connection is set to:
    `mongodb://127.0.0.1:27017/task-manager-pro`

4.  **Start the Server**
    ```bash
    npm start
    ```
    *Note: The server runs on port **5001** by default.*

5.  **Access the Application**
    Open your browser and navigate to `http://localhost:5001/user/login`.

---

## ⚙️ Configuration

You can configure the database connection in `connect.js` and server port in `index.js`.

**Environment Variables (Recommended)**
For production, create a `.env` file in the root directory:
```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/task-manager-pro
JWT_SECRET=your_secret_key_here
```
*(Note: You will need to update the code to use `process.env` variables if you add this file).*

---

## 📖 Usage

### Initial Setup (Admin)
Since there is no public signup for Admins, you must manually create an admin entry in your MongoDB database under the `admins` collection with the role `"ADMIN"`.

### User Flow
1.  **Sign Up**: Create an account with a unique username and email.
2.  **Login**: Access your dashboard using credentials.
3.  **Dashboard**: Add tasks, edit descriptions, or change statuses.
4.  **Logout**: Securely end your session.

### Admin Flow
1.  **Login**: Log in with admin credentials to be redirected to `/admin`.
2.  **Manage Users**: Edit user details or delete users (deleting a user cascades to delete their tasks).
3.  **View Statistics**: See how many tasks represent specific statuses.

---

## 📂 Project Structure

```text
task-manager-pro/
├── connect.js              # Database connection logic
├── index.js                # Application entry point
├── controllers/            # Business logic for Users and Tasks
│   ├── addTasks.js
│   └── users.js
├── middlewares/            # Auth and Role-based access control
│   └── users.js
├── models/                 # Mongoose Schemas
│   ├── admin.js
│   ├── task-manager.js
│   └── users.js
├── public/                 # Static assets (CSS, JS)
│   ├── css/
│   └── js/
├── router/                 # Express Routes
│   ├── adminRouter.js
│   ├── staticRouter.js
│   └── users.js
├── service/                # JWT Token services
│   └── auth.js
└── views/                  # EJS Templates
    ├── admin.ejs
    ├── home.ejs
    ├── signin.ejs
    └── ...
```

---

## 📡 API Endpoints

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/user/signup` | Register a new user | Public |
| `POST` | `/user/signin/:checked` | Login user (checked=remember me) | Public |
| `POST` | `/user/add-task` | Create a new task | User |
| `POST` | `/user/update-task/:id` | Update an existing task | User |
| `GET` | `/user/delete-task/:id` | Delete a task | User |
| `GET` | `/admin` | Admin Dashboard | Admin |
| `GET` | `/admin/setting/:name` | Admin Settings Page | Admin |

---

## 📸 Screenshots

### 1. User Dashboard
*(Add screenshot of `home.ejs` rendering)*

### 2. Admin Dashboard
*(Add screenshot of `admin.ejs` rendering)*

### 3. Login Page
*(Add screenshot of `signin.ejs` rendering)*

---

## 🤝 Contributing

Contributions are welcome!
1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

### 👨‍💻 Author

Built with ❤️ by **Dharamdan**.
*Feel free to reach out for collaboration or questions!*