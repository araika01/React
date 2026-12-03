import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";

import {
  Brain,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import { validateAuthForm } from "../utils/validation";
import { getAuthError } from "../services/authService";
import Loading from "./Loading";

export default function AuthForm({ mode = "login" }) {
  const isSignup = mode === "signup";

  const {
    login,
    signup,
    googleLogin,
    user,
    loading,
    } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo =
    location.state?.from || "/dashboard";

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setServerError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (submitting) return;

    const validationErrors =
      validateAuthForm(values, isSignup);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      if (isSignup) {
        await signup(
          values.name.trim(),
          values.email.trim(),
          values.password
        );
      } else {
        await login(
          values.email.trim(),
          values.password
        );
      }

      navigate(redirectTo, {
        replace: true,
      });
    } catch (error) {
      setServerError(getAuthError(error));
    } finally {
      setSubmitting(false);
    }
  }
  async function handleGoogleLogin() {
    if (submitting) return;

    setSubmitting(true);
    setServerError("");
    setErrors({});

    try {
        await googleLogin();

        navigate(redirectTo, {
        replace: true,
        });
    } catch (error) {
        setServerError(getAuthError(error));
    } finally {
        setSubmitting(false);
    }
    }
  if (loading) return <Loading />;

  if (user && !submitting) {
    return <Navigate to={redirectTo} replace />;
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-heading">
          <Brain size={42} />

          <h1>
            {isSignup
              ? "Create account"
              : "Welcome back"}
          </h1>

          <p>
            {isSignup
              ? "Join Quiz Party and create your own quizzes."
              : "Sign in to your Quiz Party account."}
          </p>
        </div>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
          noValidate
        >
          {isSignup && (
            <div className="form-group">
              <label htmlFor="name">Full name</label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={values.name}
                onChange={handleChange}
                disabled={submitting}
              />

              {errors.name && (
                <span className="field-error">
                  {errors.name}
                </span>
              )}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              disabled={submitting}
            />

            {errors.email && (
              <span className="field-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={
                  isSignup
                    ? "new-password"
                    : "current-password"
                }
                placeholder="Enter password"
                value={values.password}
                onChange={handleChange}
                disabled={submitting}
              />

              <button
                type="button"
                className="password-toggle"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                onClick={() =>
                  setShowPassword((prev) => !prev)
                }
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {isSignup && (
              <small className="form-hint">
                At least 8 characters, one number
                and one special character.
              </small>
            )}

            {errors.password && (
              <span className="field-error">
                {errors.password}
              </span>
            )}
          </div>

          {isSignup && (
            <div className="form-group">
              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Repeat password"
                value={values.confirmPassword}
                onChange={handleChange}
                disabled={submitting}
              />

              {errors.confirmPassword && (
                <span className="field-error">
                  {errors.confirmPassword}
                </span>
              )}
            </div>
          )}

          {serverError && (
            <div className="form-error" role="alert">
              {serverError}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={submitting}
          >
            {submitting && (
              <LoaderCircle
                size={18}
                className="spinner"
              />
            )}

            {submitting
              ? "Please wait..."
              : isSignup
                ? "Create Account"
                : "Sign In"}
          </button>
        </form>

        <div className="auth-divider">
            <span>or</span>
            </div>

            <button
            type="button"
            className="google-button"
            onClick={handleGoogleLogin}
            disabled={submitting}
            >
            <svg
                width="20"
                height="20"
                viewBox="0 0 48 48"
                aria-hidden="true"
            >
                <path
                fill="#4285F4"
                d="M43.61 24.46c0-1.36-.12-2.66-.34-3.92H24v7.42h11a9.4 9.4 0 0 1-4.08 6.17v5h6.6c3.86-3.56 6.09-8.8 6.09-14.67z"
                />
                <path
                fill="#34A853"
                d="M24 44c5.5 0 10.12-1.82 13.5-4.94l-6.6-5c-1.82 1.22-4.15 1.94-6.9 1.94-5.32 0-9.83-3.6-11.44-8.44H5.75v5.16A20 20 0 0 0 24 44z"
                />
                <path
                fill="#FBBC05"
                d="M12.56 27.56a12 12 0 0 1 0-7.12v-5.16H5.75a20 20 0 0 0 0 17.44z"
                />
                <path
                fill="#EA4335"
                d="M24 12c3 0 5.7 1.03 7.82 3.05l5.86-5.86C34.12 5.88 29.5 4 24 4A20 20 0 0 0 5.75 15.28l6.81 5.16C14.17 15.6 18.68 12 24 12z"
                />
            </svg>

            Continue with Google
            </button>

        <p className="auth-switch">
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          {" "}

          <Link
            to={isSignup ? "/login" : "/signup"}
            state={location.state}
          >
            {isSignup ? "Sign in" : "Sign up"}
          </Link>
        </p>
      </div>
    </div>
  );
}