import {
  FaCircleCheck,
  FaClipboardList,
  FaClockRotateLeft,
  FaHouse,
  FaPlus,
  FaRightFromBracket,
  FaUsers,
} from "react-icons/fa6";
import { NavLink, useNavigate } from "react-router-dom";
import {
  getLoggedInUser,
  isAdminUser,
  isUserLoggedIn,
  logout,
} from "../service/AuthApiService";
import ThemeButton from "./ThemeButton";

const AppHeader = () => {
  const authenticated = isUserLoggedIn();
  const navigate = useNavigate();
  const username = getLoggedInUser();
  const admin = isAdminUser();
  const signOut = () => {
    logout();
    navigate("/login");
  };

  if (!authenticated) {
    return (
      <header className="public-nav">
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <FaCircleCheck />
          </span>
          Tasky
        </NavLink>
        <nav>
          <NavLink to="/login">Log in</NavLink>
          <NavLink className="button button-small" to="/create-account">
            Create account
          </NavLink>
        </nav>
      </header>
    );
  }

  const navItems = admin
    ? [["/admin/users", "Users", FaUsers]]
    : [
        ["/tasks", "Dashboard", FaClipboardList],
        ["/history", "Completed", FaClockRotateLeft],
        ["/add-task", "Add a task", FaPlus],
      ];
  return (
    <>
      <aside className="app-sidebar">
        <NavLink to={admin ? "/admin/users" : "/tasks"} className="brand">
          <span className="brand-mark">
            <FaCircleCheck />
          </span>
          Tasky
        </NavLink>
        <p className="sidebar-label">
          {admin ? "ADMINISTRATION" : "YOUR WORKSPACE"}
        </p>
        <nav className="sidebar-nav">
          {navItems.map(([to, label, Icon]) => (
            <NavLink key={to} to={to}>
              <Icon />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="student-chip">
            <span>{username?.slice(0, 1).toUpperCase()}</span>
            <div>
              <strong>{username}</strong>
              <small>{admin ? "Administrator" : "Student workspace"}</small>
            </div>
          </div>
          <ThemeButton />
          <button className="sign-out" type="button" onClick={signOut}>
            <FaRightFromBracket />
            Log out
          </button>
        </div>
      </aside>
      <header className="mobile-bar">
        <NavLink to={admin ? "/admin/users" : "/tasks"} className="brand">
          <span className="brand-mark">
            <FaCircleCheck />
          </span>
          Tasky
        </NavLink>
        <div>
          <ThemeButton />
          <button
            className="icon-button"
            type="button"
            onClick={signOut}
            aria-label="Log out"
          >
            <FaRightFromBracket />
          </button>
        </div>
      </header>
      <nav className="mobile-nav">
        {admin ? (
          <NavLink to="/admin/users" className="mobile-add">
            <FaUsers />
            <span>Users</span>
          </NavLink>
        ) : (
          <>
            <NavLink to="/tasks">
              <FaHouse />
              <span>Home</span>
            </NavLink>
            <NavLink to="/history">
              <FaClockRotateLeft />
              <span>Done</span>
            </NavLink>
            <NavLink to="/add-task" className="mobile-add">
              <FaPlus />
              <span>Add</span>
            </NavLink>
          </>
        )}
      </nav>
    </>
  );
};

export default AppHeader;
