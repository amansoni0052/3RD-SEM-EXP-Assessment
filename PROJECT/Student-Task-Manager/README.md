<<<<<<< HEAD
# Student Task Manager

A beginner-friendly full-stack task management application for students. Users can add tasks, view saved tasks, mark tasks as completed, and delete tasks.

## Objectives

- Build a web server using Express.js.
- Connect a Node.js application to MongoDB using Mongoose.
- Create REST API routes for CRUD operations.
- Use HTML, CSS, and JavaScript for a simple frontend.
- Maintain a project using Git and GitHub.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- HTML5, CSS3, JavaScript
- Git and GitHub

## Project Structure

```text
Student-Task-Manager/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── src/
│   ├── models/
│   │   └── Task.js
│   └── routes/
│       └── taskRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Prerequisites

Install Node.js and npm. You also need a MongoDB database, either a local MongoDB server or a MongoDB Atlas cluster.

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/Student-Task-Manager.git
   ```

2. Open the project directory:

   ```bash
   cd Student-Task-Manager
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory. Copy the values from `.env.example` and set your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/student_task_manager
   PORT=5000
   ```

   For MongoDB Atlas, replace the local URI with your Atlas connection string. Keep `.env` private and never upload it to GitHub.

## Run the Project

Start in development mode:

```bash
npm run dev
```

Or start normally:

```bash
npm start
```

Open `http://localhost:5000` in your browser.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check API status |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task completion |
| DELETE | `/api/tasks/:id` | Delete a task |

## Dependencies

- `express`: Creates the web server and API routes.
- `mongoose`: Connects Node.js with MongoDB and defines the task model.
- `dotenv`: Loads environment variables from `.env`.
- `cors`: Enables Cross-Origin Resource Sharing.
- `nodemon`: Restarts the server during development.

## GitHub Upload

```bash
git init
git add .
git commit -m "Initial Student Task Manager project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Student-Task-Manager.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. If the remote is already configured, do not add it again.

## Conclusion

The Student Task Manager demonstrates Express.js server development, MongoDB database connectivity, REST API implementation, and GitHub version control.
=======
# 3RD-SEM-EXP
>>>>>>> 495b432c146dcef98a1262820e9f4c171c2ea05d
