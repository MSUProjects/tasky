/* eslint-disable react/prop-types */
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppHeader from "./component/AppHeader";
import TaskBoard from "./component/TaskBoard";
import TaskEditor from "./component/TaskEditor";
import LandingPage from "./component/LandingPage";
import TaskDetail from "./component/TaskDetail";
import AuthPage from "./component/AuthPage";
import AdminUsers from "./component/AdminUsers";
import { getLoggedInUserId, isAdminUser, isUserLoggedIn } from "./service/AuthApiService";
import "./App.css";

const UserRoute = ({ children }) =>
  !isUserLoggedIn() ? <Navigate to="/login" replace /> : isAdminUser() ? <Navigate to="/admin/users" replace /> : children;

const AdminRoute = ({ children }) =>
  !isUserLoggedIn() ? <Navigate to="/login" replace /> : isAdminUser() ? children : <Navigate to="/tasks" replace />;

const AppLayout = () => {
  const location = useLocation();
  return <>
    <AppHeader />
    <main key={location.pathname} className={isUserLoggedIn() ? "app-content" : "public-content"}>
      <Outlet />
    </main>
  </>;
};

const UserTaskBoard = ({ completedView = false }) =>
  <UserRoute><TaskBoard userId={getLoggedInUserId()} completedView={completedView} /></UserRoute>;

const UserTaskEditor = () =>
  <UserRoute><TaskEditor userId={getLoggedInUserId()} /></UserRoute>;

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2800} theme="colored" />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/create-account" element={<AuthPage mode="register" />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/tasks" element={<UserTaskBoard />} />
          <Route path="/history" element={<UserTaskBoard completedView />} />
          <Route path="/add-task" element={<UserTaskEditor />} />
          <Route path="/update-task/:id" element={<UserTaskEditor />} />
          <Route path="/task-details/:id" element={<UserRoute><TaskDetail /></UserRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
