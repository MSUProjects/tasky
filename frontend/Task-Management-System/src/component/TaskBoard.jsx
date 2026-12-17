/* eslint-disable react/prop-types, react-hooks/exhaustive-deps */
import { useEffect, useMemo, useState } from "react";
import {
  FaArrowRotateRight,
  FaCheck,
  FaCircleExclamation,
  FaClipboardCheck,
  FaListCheck,
  FaMagnifyingGlass,
  FaPlus,
} from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import {
  deleteTask,
  markDone,
  markPending,
  retrieveAllTasks,
} from "../service/TaskApiService";
import { toast } from "react-toastify";
import TaskCard from "./TaskCard";

const TaskBoard = ({ userId, completedView = false }) => {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(completedView ? "completed" : "pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const navigate = useNavigate();

  const loadTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await retrieveAllTasks(userId);
      setTasks(response.data);
    } catch {
      setError(
        "We could not load your tasks. Check that the backend is running and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setQuery("");
    setStatus(completedView ? "completed" : "pending");
    if (userId) loadTasks();
  }, [userId, completedView]);

  const counts = useMemo(
    () => ({
      total: tasks.length,
      completed: tasks.filter((task) => task.completed).length,
      pending: tasks.filter((task) => !task.completed).length,
    }),
    [tasks],
  );
  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        const matchesSearch = `${task.task} ${task.details || ""}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesStatus =
          status === "all" ||
          (status === "completed" ? task.completed : !task.completed);
        return matchesSearch && matchesStatus;
      }),
    [tasks, query, status],
  );

  const changeStatus = async (task) => {
    setBusyId(task.id);
    try {
      await (task.completed ? markPending(task.id) : markDone(task.id));
      toast.success(
        task.completed
          ? "Task moved back to pending"
          : "Nice work — task completed!",
      );
      await loadTasks();
    } catch {
      toast.error("The task status could not be updated.");
    } finally {
      setBusyId(null);
    }
  };
  const removeTask = async (id) => {
    if (!window.confirm("Delete this task? This cannot be undone.")) return;
    setBusyId(id);
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
      toast.success("Task deleted");
    } catch {
      toast.error("The task could not be deleted.");
    } finally {
      setBusyId(null);
    }
  };

  const heading = completedView ? "Completed tasks" : "My dashboard";
  const subheading = completedView
    ? "Your finished work, all in one place."
    : "A small step today is still progress.";
  return (
    <section className="workspace-page">
      <div className="page-intro">
        <div>
          <p className="eyebrow">
            {completedView ? "TASK ARCHIVE" : "STUDENT PRODUCTIVITY"}
          </p>
          <h1>{heading}</h1>
          <p>{subheading}</p>
        </div>
        <button
          className="button"
          type="button"
          onClick={() => navigate("/add-task")}
        >
          <FaPlus />
          Add task
        </button>
      </div>
      {!completedView && (
        <div className="stat-grid">
          <div className="stat-card purple">
            <span>
              <FaListCheck />
            </span>
            <div>
              <small>Total tasks</small>
              <strong>{counts.total}</strong>
            </div>
          </div>
          <div className="stat-card orange">
            <span>
              <FaArrowRotateRight />
            </span>
            <div>
              <small>In progress</small>
              <strong>{counts.pending}</strong>
            </div>
          </div>
          <div className="stat-card green">
            <span>
              <FaClipboardCheck />
            </span>
            <div>
              <small>Completed</small>
              <strong>{counts.completed}</strong>
            </div>
          </div>
        </div>
      )}
      <section className="task-panel">
        <div className="task-panel-top">
          <div>
            <h2>{completedView ? "Your wins" : "Tasks to focus on"}</h2>
            <p>
              {filteredTasks.length} task{filteredTasks.length === 1 ? "" : "s"}{" "}
              showing
            </p>
          </div>
          <button
            className="subtle-button"
            type="button"
            onClick={loadTasks}
            aria-label="Refresh tasks"
          >
            <FaArrowRotateRight />
            Refresh
          </button>
        </div>
        <div className="task-tools">
          <label className="search-box">
            <FaMagnifyingGlass />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tasks or notes..."
            />
          </label>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filter tasks by status"
          >
            <option value="all">All statuses</option>
            <option value="pending">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        {loading && (
          <div className="state-message">
            <span className="spinner" />
            Loading your workspace...
          </div>
        )}
        {!loading && error && (
          <div className="state-message error">
            <FaCircleExclamation />
            <div>
              <strong>Couldn’t load tasks</strong>
              <p>{error}</p>
            </div>
            <button className="subtle-button" type="button" onClick={loadTasks}>
              Try again
            </button>
          </div>
        )}
        {!loading && !error && filteredTasks.length === 0 && (
          <div className="empty-state">
            <span>
              <FaCheck />
            </span>
            <h3>
              {query || status !== (completedView ? "completed" : "pending")
                ? "No matching tasks"
                : completedView
                  ? "No completed tasks yet"
                  : "Your list is clear"}
            </h3>
            <p>
              {completedView
                ? "Finished tasks will show up here when you check them off."
                : "Add a task and turn a big plan into a doable next step."}
            </p>
            {!completedView && (
              <button
                className="button"
                type="button"
                onClick={() => navigate("/add-task")}
              >
                <FaPlus />
                Create your first task
              </button>
            )}
          </div>
        )}
        {!loading && !error && filteredTasks.length > 0 && (
          <div className="task-list">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                busy={busyId === task.id}
                onToggle={changeStatus}
                onDelete={removeTask}
                onView={(id) => navigate(`/task-details/${id}`)}
                onEdit={(id) => navigate(`/update-task/${id}`)}
              />
            ))}
          </div>
        )}
      </section>
    </section>
  );
};

export default TaskBoard;
