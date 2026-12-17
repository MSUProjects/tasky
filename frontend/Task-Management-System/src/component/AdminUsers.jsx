import { useEffect, useState } from "react";
import {
  FaArrowRotateRight,
  FaCircleExclamation,
  FaTrashCan,
  FaUserGear,
  FaUsers,
} from "react-icons/fa6";
import { toast } from "react-toastify";
import { deleteUser, retrieveUsers } from "../service/AdminApiService";
import { getLoggedInUserId } from "../service/AuthApiService";
import "../css/AdminUsers.css";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const currentUserId = Number(getLoggedInUserId());
  const loadUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await retrieveUsers();
      setUsers(response.data);
    } catch {
      setError(
        "We could not load the user list. Check that the backend is running and try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadUsers();
  }, []);
  const removeUser = async (user) => {
    if (
      !window.confirm(
        `Remove ${user.username}? Their tasks will also be deleted. This cannot be undone.`,
      )
    )
      return;
    setDeletingId(user.id);
    try {
      await deleteUser(user.id);
      setUsers((current) => current.filter((item) => item.id !== user.id));
      toast.success("User removed");
    } catch (requestError) {
      toast.error(
        requestError.response?.data?.message ||
          "The user could not be removed.",
      );
    } finally {
      setDeletingId(null);
    }
  };
  const userCount = users.filter((user) => user.role === "USER").length;
  return (
    <section className="workspace-page admin-page">
      <div className="page-intro">
        <div>
          <p className="eyebrow">
            <FaUserGear />
            ADMINISTRATION
          </p>
          <h1>User management</h1>
          <p>Manage accounts for the Tasky workspace.</p>
        </div>
      </div>
      <div className="stat-grid">
        <div className="stat-card purple">
          <span>
            <FaUsers />
          </span>
          <div>
            <small>All accounts</small>
            <strong>{users.length}</strong>
          </div>
        </div>
        <div className="stat-card green">
          <span>
            <FaUsers />
          </span>
          <div>
            <small>Student accounts</small>
            <strong>{userCount}</strong>
          </div>
        </div>
      </div>
      <section className="task-panel">
        <div className="task-panel-top">
          <div>
            <h2>Workspace users</h2>
            <p>
              {users.length} account{users.length === 1 ? "" : "s"} in this
              workspace
            </p>
          </div>
          <button
            className="subtle-button"
            type="button"
            onClick={loadUsers}
            disabled={loading}
          >
            <FaArrowRotateRight />
            Refresh
          </button>
        </div>
        {loading && (
          <div className="state-message">
            <span className="spinner" />
            Loading users...
          </div>
        )}
        {!loading && error && (
          <div className="state-message error">
            <FaCircleExclamation />
            <div>
              <strong>Couldn’t load users</strong>
              <p>{error}</p>
            </div>
            <button className="subtle-button" type="button" onClick={loadUsers}>
              Try again
            </button>
          </div>
        )}
        {!loading && !error && (
          <div className="user-table-wrap">
            <table className="user-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="user-name">
                        <span>{user.username.slice(0, 1).toUpperCase()}</span>
                        <strong>
                          {user.username}
                          {user.id === currentUserId && " (you)"}
                        </strong>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-pill ${user.role.toLowerCase()}`}>
                        {user.role === "ADMIN" ? "Administrator" : "User"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="icon-button delete-user"
                        type="button"
                        onClick={() => removeUser(user)}
                        disabled={
                          user.id === currentUserId || deletingId === user.id
                        }
                        aria-label={`Remove ${user.username}`}
                        title={
                          user.id === currentUserId
                            ? "You cannot remove your own account"
                            : "Remove user"
                        }
                      >
                        <FaTrashCan />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  );
};

export default AdminUsers;
