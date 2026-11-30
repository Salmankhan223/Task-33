
import axios from "axios";

const API = axios.create({
baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/tasks",
});

// Get all tasks and search tasks
export const getTasks = (search = "") =>
  API.get("/", { params: { search } });

// Add new task
export const addTask = (task) =>
  API.post("/", task);

// Update task
export const updateTask = (id, task) =>
  API.put(`/${id}`, task);

// Update task status
export const updateTaskStatus = (id, completed) =>
  API.patch(`/${id}`, { completed });

// Delete task
export const deleteTask = (id) =>
  API.delete(`/${id}`);
