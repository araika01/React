import { useMemo } from "react";

import {
  UserCircle,
  Trophy,
  CircleCheck,
  CircleHelp,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import useAttempts from "../hooks/useAttempts";

import {
  calculateDashboardStats,
} from "../utils/dashboardStats";

import StatCard from "../components/StatCard";
import AttemptHistory from "../components/AttemptHistory";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function formatDate(value) {
  if (!value) return "Unavailable";

  return new Date(value).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );
}

export default function Profile() {
  const { user } = useAuth();

  const {
    attempts,
    loading,
    error,
    refresh,
  } = useAttempts();

  const stats = useMemo(
    () =>
      calculateDashboardStats([], attempts),
    [attempts]
  );

  const provider =
    user.provider === "google.com"
      ? "Google"
      : "Email / Password";

  return (
    <div className="container page-section">
      <div className="profile-wrapper">
        <div className="catalog-heading">
          <h1>My Profile</h1>

          <p>
            View your account and quiz activity.
          </p>
        </div>

        <section className="profile-card">
          <div className="profile-card-heading">
            <div className="profile-avatar">
              <UserCircle size={58} />
            </div>

            <div>
              <h2>
                {user.displayName || "Quiz Player"}
              </h2>

              <p>{user.email}</p>

              <span className="provider-label">
                {provider}
              </span>
            </div>
          </div>

          <div className="profile-information">
            <div className="profile-info-row">
              <span>Full name</span>

              <strong>
                {user.displayName || "Not provided"}
              </strong>
            </div>

            <div className="profile-info-row">
              <span>Email</span>
              <strong>{user.email}</strong>
            </div>

            <div className="profile-info-row">
              <span>Authentication</span>
              <strong>{provider}</strong>
            </div>

            <div className="profile-info-row">
              <span>Member since</span>

              <strong>
                {formatDate(user.createdAt)}
              </strong>
            </div>

            <div className="profile-info-row">
              <span>Last login</span>

              <strong>
                {formatDate(user.lastLogin)}
              </strong>
            </div>
          </div>
        </section>

        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage
            message={error}
            onRetry={refresh}
          />
        ) : (
          <>
            <div className="profile-stats">
              <StatCard
                icon={<CircleCheck size={23} />}
                label="Total Attempts"
                value={stats.totalAttempts}
              />

              <StatCard
                icon={<Trophy size={23} />}
                label="Best Accuracy"
                value={`${stats.bestAccuracy}%`}
              />

              <StatCard
                icon={<CircleHelp size={23} />}
                label="Questions Answered"
                value={stats.totalAnswered}
              />
            </div>

            <AttemptHistory
              attempts={attempts}
            />
          </>
        )}
      </div>
    </div>
  );
}