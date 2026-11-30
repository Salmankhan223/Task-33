# To-Do List App – Frontend

## Project Overview
This is the frontend part of a To-Do List Application developed using React.js. It provides a simple and user-friendly interface to manage daily tasks.

The frontend communicates with the backend REST APIs to perform different task operations.

## Technologies Used
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

## Features
- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed or pending
- Search tasks
- Filter tasks by All, Pending and Completed
- Responsive user interface
- Display tasks stored in the database

## Project Structure
```text
frontend/
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   └── TaskItem.jsx
│   ├── services/
│   │   └── taskApi.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository.
2. Open the frontend folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the frontend folder:

```env
VITE_API_URL=https://task-33-d6tc.onrender.com/api/tasks
```

5. Start the development server:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173`

## Build for Production

Run the following command:

```bash
npm run build
```

## Live Application

Frontend Live URL: Add your Render frontend URL here.

## Backend Integration

The frontend uses Axios to communicate with the Node.js and Express.js backend APIs.

## Author
Developed as a To-Do List App project.