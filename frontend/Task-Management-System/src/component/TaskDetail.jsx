import { useEffect, useState } from "react";
import { FaArrowLeft, FaCalendar, FaCheck, FaCircleCheck, FaPen, FaRotateLeft } from "react-icons/fa6";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { markDone, markPending, retrieveTaskById } from "../service/TaskApiService";
import { formatDate } from "../utils/taskHelpers";

const TaskDetail = () => {
  const { id } = useParams(); const navigate = useNavigate(); const [task, setTask] = useState(null); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { retrieveTaskById(id).then((response) => setTask(response.data.object)).catch(() => setError("We could not load this task.")); }, [id]);
  const toggle = async () => { setBusy(true); try { await (task.completed ? markPending(task.id) : markDone(task.id)); setTask((current) => ({ ...current, completed: !current.completed })); toast.success(task.completed ? "Task returned to pending" : "Task marked complete"); } catch { toast.error("The task status could not be changed."); } finally { setBusy(false); } };
  if (error) return <section className="detail-page"><div className="detail-card state-message error">{error}<button className="subtle-button" onClick={() => navigate("/tasks")}>Return to dashboard</button></div></section>;
  if (!task) return <section className="detail-page"><div className="detail-card state-message"><span className="spinner" />Loading task...</div></section>;
  return <section className="detail-page"><button className="back-link in-page" type="button" onClick={() => navigate(-1)}><FaArrowLeft />Back</button><article className="detail-card"><div className="detail-status"><span className={task.completed ? "status-pill complete" : "status-pill pending"}>{task.completed ? <FaCircleCheck /> : <FaCheck />}{task.completed ? "Completed" : "In progress"}</span><button className="icon-button" type="button" onClick={() => navigate(`/update-task/${task.id}`)} aria-label="Edit task"><FaPen /></button></div><h1>{task.task}</h1><div className="detail-notes"><h2>Notes</h2><p>{task.details || "No extra notes for this task yet."}</p></div><div className="detail-meta"><FaCalendar /><span>Created {formatDate(task.taskCreatedAt)}</span></div><button className="button" type="button" onClick={toggle} disabled={busy}>{task.completed ? <><FaRotateLeft />Move back to pending</> : <><FaCheck />Mark as completed</>}</button></article></section>;
};

export default TaskDetail;
