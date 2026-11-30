
const Task = require("../models/Task");

// Create task
const createTask = async (data) => {
  return await Task.create(data);
};

// Get all tasks
const getAllTasks = async (search = "") => {
  const query = search
    ? {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  return await Task.find(query).sort({ createdAt: -1 });
};

// Get single task
const getTaskById = async (id) => {
  return await Task.findById(id);
};

// Update task
const updateTask = async (id, data) => {
  return await Task.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

// Delete task
const deleteTask = async (id) => {
  return await Task.findByIdAndDelete(id);
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
