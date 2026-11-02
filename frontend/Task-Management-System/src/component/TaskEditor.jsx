/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { FaArrowLeft, FaBookOpen, FaFloppyDisk, FaPenToSquare } from "react-icons/fa6";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { createTask, retrieveTaskById, updateTask } from "../service/TaskApiService";
import { getTaskPayload } from "../utils/taskHelpers";

const TaskEditor = ({ userId }) => {
  const { id } = useParams();
  const editing = Boolean(id);
  const [form, setForm] = useState({ task: "", details: "", completed: false, taskCreatedAt: "" });
  const [loading, setLoading] = useState(editing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useEffect(() => { if (!editing) return; retrieveTaskById(id).then((response) => { const task = response.data.object; setForm({ task: task.task || "", details: task.details || "", completed: task.completed, taskCreatedAt: task.taskCreatedAt || "" }); }).catch(() => setError("We could not find that task.")).finally(() => setLoading(false)); }, [editing, id]);
  const submit = async (event) => { event.preventDefault(); if (!form.task.trim()) { setError("Please give your task a title before saving."); return; } setSubmitting(true); setError(""); try { const payload = getTaskPayload(form); if (editing) await updateTask(payload, id); else await createTask(payload, userId); toast.success(editing ? "Task updated" : "Task added to your list"); navigate("/tasks"); } catch { setError("Your task could not be saved. Please try again."); } finally { setSubmitting(false); } };
  if (loading) return <div className="editor-page"><div className="editor-card state-message"><span className="spinner" />Loading task...</div></div>;
  return <section className="editor-page"><button className="back-link in-page" type="button" onClick={() => navigate(-1)}><FaArrowLeft />Back</button><div className="editor-card"><div className="editor-icon">{editing ? <FaPenToSquare /> : <FaBookOpen />}</div><p className="eyebrow">{editing ? "MAKE A CHANGE" : "ONE STEP AT A TIME"}</p><h1>{editing ? "Edit your task" : "What are you working on?"}</h1><p className="form-intro">{editing ? "Update the details, then get back to your flow." : "Keep it clear and small enough to start today."}</p><form onSubmit={submit} noValidate>{error && <div className="form-alert">{error}</div>}<label>Task title <span>*</span><input className="large-input" value={form.task} onChange={(event) => setForm((current) => ({ ...current, task: event.target.value }))} placeholder="e.g. Review database notes" autoFocus /></label><label>Notes <small>(optional)</small><textarea value={form.details} onChange={(event) => setForm((current) => ({ ...current, details: event.target.value }))} placeholder="Add a few helpful details, links, or reminders..." rows="5" /></label><div className="editor-actions"><button className="subtle-button" type="button" onClick={() => navigate(-1)}>Cancel</button><button className="button" type="submit" disabled={submitting}><FaFloppyDisk />{submitting ? "Saving..." : editing ? "Save changes" : "Add task"}</button></div></form></div></section>;
};

export default TaskEditor;
