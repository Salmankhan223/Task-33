
function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="task-item">
      <div className="task-details">
        <h3 className={task.completed ? "completed" : ""}>
          {task.title}
        </h3>

        <p>{task.description}</p>

        <label>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() =>
              onStatusChange(task._id, !task.completed)
            }
          />
          Completed
        </label>
      </div>

      <div className="task-actions">
        <button onClick={() => onEdit(task)}>Edit</button>
        <button onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
