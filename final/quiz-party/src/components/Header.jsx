import { useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";
import {
  Brain,
  Menu,
  X,
  UserCircle,
  ChevronDown,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

import useAuth from "../hooks/useAuth";

export default function Header() {
  const { user, loading, logout } = useAuth();

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  function closeMenus() {
    setMenuOpen(false);
    setProfileOpen(false);
  }

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      await logout();

      closeMenus();

      navigate("/", { replace: true });
    } catch {
      setLogoutError(
        "Unable to sign out. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="header">
      <div className="container nav-container">
        <Link
          to="/"
          className="logo"
          onClick={closeMenus}
        >
          <Brain size={28} />
          <span>QuizParty</span>
        </Link>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen((prev) => !prev)
          }
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav
          className={`navigation ${
            menuOpen ? "open" : ""
          }`}
        >
          <NavLink
            to="/"
            end
            onClick={closeMenus}
          >
            Home
          </NavLink>

          <NavLink
            to="/questions"
            onClick={closeMenus}
          >
            Questions
          </NavLink>

          <NavLink
            to="/my-quizzes"
            onClick={closeMenus}
          >
            My Quizzes
          </NavLink>

          {!loading && !user && (
            <Link
              to="/login"
              className="btn btn-primary"
              onClick={closeMenus}
            >
              Sign In
            </Link>
          )}

          {!loading && user && (
            <div className="profile-menu">
              <button
                className="profile-trigger"
                aria-expanded={profileOpen}
                onClick={() =>
                  setProfileOpen((prev) => !prev)
                }
              >
                <UserCircle size={22} />

                <span>
                  {user.displayName || "Account"}
                </span>

                <ChevronDown size={16} />
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="dropdown-user">
                    <strong>
                      {user.displayName || "Account"}
                    </strong>

                    <small>{user.email}</small>
                  </div>

                  <Link
                    to="/dashboard"
                    onClick={closeMenus}
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <Link
                    to="/profile"
                    onClick={closeMenus}
                  >
                    <UserCircle size={17} />
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                  >
                    <LogOut size={17} />

                    {loggingOut
                      ? "Signing out..."
                      : "Sign Out"}
                  </button>

                  {logoutError && (
                    <small
                      className="field-error"
                      role="alert"
                    >
                      {logoutError}
                    </small>
                  )}
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}