export const formatDate = (value) => {
  if (!value) return "No date available";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};

export const getTaskPayload = ({ task, details, completed, taskCreatedAt }) => ({
  task: task.trim(),
  details: details.trim(),
  completed: Boolean(completed),
  taskCreatedAt: taskCreatedAt || new Date().toISOString(),
});
