import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiUser } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";
import "./Signup.css";

function getPasswordStrength(password) {
  if (!password) return 0;
  return [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ].filter(Boolean).length;
}

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const passwordStrength = getPasswordStrength(form.password);
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthClasses = ["", "strength-weak", "strength-fair", "strength-good", "strength-strong"];

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Your passwords don’t match. Please check and try again.");
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        "https://my-rtu-web.onrender.com/api/auth/signup",
        {
          name: form.name,
          email: form.email,
          password: form.password,
        }
      );

      setSuccess("Your account has been created. Redirecting you to sign in...");
      window.setTimeout(() => navigate("/login", { state: { signupSuccess: true } }), 900);
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="signup-form">
        <h2 className="signup-heading">Create your account</h2>
        <p className="signup-intro">Your RTU study space is just a few details away.</p>

        <form onSubmit={handleSubmit}>
          <label className="auth-field">
            <span className="auth-field-label">Full name</span>
            <span className="auth-input-wrap">
              <FiUser className="auth-input-icon" aria-hidden="true" />
              <input
                className="auth-input"
                type="text"
                name="name"
                placeholder="Your full name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </span>
          </label>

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
                placeholder="Create a strong password"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
              />
              <button
                className="auth-password-toggle"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide passwords" : "Show passwords"}
              >
                {showPassword ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
              </button>
            </span>
          </label>

          {form.password && (
            <div className="password-strength" aria-live="polite">
              <div className="password-strength-bars" aria-hidden="true">
                {[1, 2, 3, 4].map((level) => (
                  <span
                    key={level}
                    className={passwordStrength >= level ? strengthClasses[passwordStrength] : ""}
                  />
                ))}
              </div>
              <span className="password-strength-label">
                {strengthLabels[passwordStrength] || "Weak"}
              </span>
            </div>
          )}

          <label className="auth-field">
            <span className="auth-field-label">Confirm password</span>
            <span className="auth-input-wrap">
              <FiLock className="auth-input-icon" aria-hidden="true" />
              <input
                className="auth-input"
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Enter your password again"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </span>
          </label>

          <label className="signup-terms">
            <span className="auth-check-label">
              <input
                className="auth-checkbox"
                type="checkbox"
                checked={termsAccepted}
                onChange={(event) => setTermsAccepted(event.target.checked)}
                required
              />
              I agree to the Terms and Conditions.
            </span>
          </label>

          {error && <div className="auth-feedback" role="alert">{error}</div>}
          {success && <div className="auth-feedback auth-feedback-success" role="status">{success}</div>}

          <button className="auth-submit" type="submit" disabled={loading || !termsAccepted}>
            {loading ? <><span className="auth-spinner" /> Creating account...</> : <>Create account <FiArrowRight className="auth-submit-icon" aria-hidden="true" /></>}
          </button>
        </form>

        <p className="auth-switch-copy signup-switch">
          Already have an account?{" "}
          <Link className="auth-link" to="/login">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Signup;
