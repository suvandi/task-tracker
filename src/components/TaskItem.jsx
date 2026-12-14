export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <span className="task-text" onClick={() => onToggle(task.id)}>
        {task.text}
      </span>
      <button
        className="btn-delete"
        type="button"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  );
}