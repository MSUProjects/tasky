/* eslint-disable react/prop-types */
import {
  FaCheck,
  FaEllipsis,
  FaEye,
  FaPen,
  FaRotateLeft,
  FaTrash,
} from "react-icons/fa6";
import { formatDate } from "../utils/taskHelpers";

const TaskCard = ({ task, onToggle, onView, onEdit, onDelete, busy }) => {
  const complete = task.completed;
  return (
    <article className={`task-card ${complete ? "is-complete" : ""}`}>
      <button
        className={`task-check ${complete ? "checked" : ""}`}
        type="button"
        onClick={() => onToggle(task)}
        disabled={busy}
        aria-label={complete ? "Mark task as pending" : "Mark task as complete"}
      >
        {complete && <FaCheck />}
      </button>
      <div className="task-card-copy">
        <div className="task-card-heading">
          <h3>{task.task}</h3>
          {complete && <span className="status-pill complete">Completed</span>}
        </div>
        {task.details && <p>{task.details}</p>}
        <small>Created {formatDate(task.taskCreatedAt)}</small>
      </div>
      <div className="task-actions" aria-label="Task actions">
        <button type="button" title="View task" onClick={() => onView(task.id)}>
          <FaEye />
        </button>
        <button type="button" title="Edit task" onClick={() => onEdit(task.id)}>
          <FaPen />
        </button>
        <button
          type="button"
          title={complete ? "Return to pending" : "Complete task"}
          onClick={() => onToggle(task)}
          disabled={busy}
        >
          {complete ? <FaRotateLeft /> : <FaCheck />}
        </button>
        <button
          className="danger"
          type="button"
          title="Delete task"
          onClick={() => onDelete(task.id)}
          disabled={busy}
        >
          <FaTrash />
        </button>
      </div>
      <span className="task-menu-hint">
        <FaEllipsis />
      </span>
    </article>
  );
};

export default TaskCard;
