
import { useEffect, useState } from "react";
import {
  getTasks,
  addTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} from "./services/taskApi";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTasks(search);
      setTasks(response.data.tasks);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [search]);

  // Add or update task
  const handleSubmit = async (taskData) => {
    try {
      setError("");

      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        setEditingTask(null);
      } else {
        await addTask(taskData);
      }

      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save task"
      );
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      setError("");
      await deleteTask(id);
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task"
      );
    }
  };

  // Update task status
  const handleStatusChange = async (id, completed) => {
    try {
      setError("");
      await updateTaskStatus(id, completed);
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update status"
      );
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="app">
      <header className="header">
        <h1>My To-Do List</h1>
        <p>Organize your day and get things done!</p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

          <TaskForm
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancel={() => setEditingTask(null)}
          />
        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <h2>My Tasks</h2>
            <span>{tasks.length} Tasks</span>
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="filters">
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
            >
              All
            </button>

            <button
              className={filter === "pending" ? "active" : ""}
              onClick={() => setFilter("pending")}
            >
              Pending
            </button>

            <button
              className={filter === "completed" ? "active" : ""}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>

          {error && <p className="error">{error}</p>}

          {loading ? (
            <p className="loading">Loading tasks...</p>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          )}
        </section>
      </main>

      <footer>
        <p>To-Do List App | Built with React, Express & MongoDB</p>
      </footer>
    </div>
  );
}

export default App;
