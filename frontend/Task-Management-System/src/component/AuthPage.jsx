/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCircleCheck,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaUser,
} from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import {
  loginApi,
  registerApi,
  saveLoggedUser,
  storeBasicAuth,
} from "../service/AuthApiService";
import loginVisual from "../assets/loginPage.jpg";

const AuthPage = ({ mode }) => {
  const registering = mode === "register";
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const update = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));
  const validate = () => {
    const next = {};
    if (!form.username.trim()) next.username = "Please enter your username.";
    if (registering && !/^\S+@\S+\.\S+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (!form.password) next.password = "Please enter your password.";
    else if (registering && form.password.length < 6)
      next.password = "Password must have at least 6 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = async (event) => {
    event.preventDefault();
    setServerError("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (registering) {
        await registerApi(form);
        navigate("/login", { state: { registered: true } });
      } else {
        const response = await loginApi(form.username, form.password);
        storeBasicAuth(`Basic ${btoa(`${form.username}:${form.password}`)}`);
        saveLoggedUser(
          response.data.id,
          response.data.username,
          response.data.role,
        );
        navigate(response.data.role === "ADMIN" ? "/admin/users" : "/tasks");
      }
    } catch (error) {
      setServerError(
        registering
          ? "We could not create your account. Try a different username or email."
          : "That username or password does not look right.",
      );
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="auth-page">
      <section className="auth-art">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <FaCircleCheck />
          </span>
          Tasky
        </Link>
        <div className="auth-art-copy">
          <p className="eyebrow">STUDENT PRODUCTIVITY</p>
          <h1>A little more calm for every busy week.</h1>
          <p>Plan it, complete it, and make room for the things that matter.</p>
        </div>
        <img src={loginVisual} alt="Student signing in to an app" />
      </section>
      <section className="auth-form-area">
        <Link to="/" className="back-link">
          <FaArrowLeft />
          Back to home
        </Link>
        <div className="auth-form-wrap">
          <p className="eyebrow">
            {registering ? "START YOUR WORKSPACE" : "WELCOME BACK"}
          </p>
          <h2>{registering ? "Create your account" : "Log in to Tasky"}</h2>
          <p className="form-intro">
            {registering
              ? "A simple place for your next big (or small) task."
              : "Your tasks are waiting for you."}
          </p>
          <form onSubmit={submit} noValidate>
            {serverError && <div className="form-alert">{serverError}</div>}
            <label>
              Username
              <div className="input-wrap">
                <FaUser />
                <input
                  value={form.username}
                  onChange={update("username")}
                  autoComplete="username"
                  placeholder="e.g. priya_23"
                />{" "}
              </div>
              {errors.username && (
                <small className="field-error">{errors.username}</small>
              )}
            </label>
            {registering && (
              <label>
                Email address
                <div className="input-wrap">
                  <span>@</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </div>
                {errors.email && (
                  <small className="field-error">{errors.email}</small>
                )}
              </label>
            )}
            <label>
              Password
              <div className="input-wrap">
                <FaLock />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={update("password")}
                  autoComplete={
                    registering ? "new-password" : "current-password"
                  }
                  placeholder={
                    registering
                      ? "At least 6 characters"
                      : "Enter your password"
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label="Show or hide password"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <small className="field-error">{errors.password}</small>
              )}
            </label>
            <button
              className="button auth-submit"
              type="submit"
              disabled={submitting}
            >
              {submitting
                ? "Please wait..."
                : registering
                  ? "Create my account"
                  : "Log in"}
              <FaArrowRight />
            </button>
          </form>
          <p className="auth-switch">
            {registering ? "Already have an account?" : "New to Tasky?"}{" "}
            <Link to={registering ? "/login" : "/create-account"}>
              {registering ? "Log in" : "Create an account"}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default AuthPage;
