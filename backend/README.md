# To-Do List App – Backend

## Project Overview
This is the backend part of a To-Do List Application developed using Node.js, Express.js and MongoDB. It provides REST APIs to manage tasks.

Users can create, view, update, search and delete tasks.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- REST API

## Features
- Create a new task
- Get all tasks
- Get a single task by ID
- Update task details
- Mark tasks as completed or pending
- Delete tasks
- Search tasks by title or description
- Store task data in MongoDB

## Project Structure
```text
backend/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── services/
│   └── taskService.js
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PUT | /api/tasks/:id | Update task |
| PATCH | /api/tasks/:id | Update task status |
| DELETE | /api/tasks/:id | Delete task |

## Installation and Setup

1. Clone the repository.
2. Open the backend folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

## Live Backend

https://task-33-d6tc.onrender.com

## Database
MongoDB Atlas is used to store task information.

## Author
Developed as a To-Do List App project.