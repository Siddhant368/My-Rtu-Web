import React, { useContext, useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [success, setSuccess] = useState(
    location.state?.signupSuccess ? "Your account is ready. Sign in to continue." : ""
  );

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError("");
    setInfo("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setInfo("");
    setSuccess("");

    try {
      const { data } = await axios.post(
        "https://my-rtu-web.onrender.com/api/auth/login",
        form
      );

      login(data, rememberMe);
      setSuccess("Signed in successfully. Taking you to your study space...");
      window.setTimeout(() => navigate("/"), 450);
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setInfo("Password reset isn’t available yet. Please contact your RTU Study Verse administrator.");
  };

  return (
    <AuthLayout>
      <div className="login-form">
        <h2 className="login-heading">Welcome back</h2>
        <p className="login-intro">Pick up where you left off. Your next big idea is waiting.</p>

        <form onSubmit={handleSubmit}>
          <label className="auth-field">
            <span className="auth-field-label">Email address</span>
            <span className="auth-input-wrap">
              <FiMail className="auth-input-icon" aria-hidden="true" />
              <input
                className="auth-input"
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(error)}
                required
              />
            </span>
          </label>

          <label className="auth-field">
            <span className="auth-field-label">Password</span>
            <span className="auth-input-wrap">
              <FiLock className="auth-input-icon" aria-hidden="true" />
              <input
                className="auth-input"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                aria-invalid={Boolean(error)}
                required
              />
              <button
                className="auth-password-toggle"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
              </button>
            </span>
          </label>

          <div className="auth-options">
            <label className="auth-check-label">
              <input
                className="auth-checkbox"
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              Remember me
            </label>
            <button className="auth-text-button" type="button" onClick={handleForgotPassword}>
              Forgot password?
            </button>
          </div>

          {error && <div className="auth-feedback" role="alert">{error}</div>}
          {info && <div className="auth-feedback auth-feedback-info" role="status">{info}</div>}
          {success && <div className="auth-feedback auth-feedback-success" role="status">{success}</div>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? <><span className="auth-spinner" /> Signing in...</> : <>Sign in <FiArrowRight className="auth-submit-icon" aria-hidden="true" /></>}
          </button>
        </form>

        <div className="auth-separator"><span>OR</span></div>
        <p className="auth-switch-copy">
          New to RTU Study Verse?{" "}
          <Link className="auth-link" to="/signup">
            Create an account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Login;
