import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

import {
  ClipboardList,
  CircleCheck,
  Target,
  CircleHelp,
  RefreshCw,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import useQuizzes from "../hooks/useQuizzes";
import useAttempts from "../hooks/useAttempts";

import {
  calculateDashboardStats,
} from "../utils/dashboardStats";

import StatCard from "../components/StatCard";
import DashboardCharts from "../components/DashboardCharts";
import AttemptHistory from "../components/AttemptHistory";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function Dashboard() {
  const { user } = useAuth();

  const quizzesData = useQuizzes();
  const attemptsData = useAttempts();

  const { quizzes } = quizzesData;
  const { attempts } = attemptsData;

  const [quizFilter, setQuizFilter] =
    useState("");

  const stats = useMemo(
    () =>
      calculateDashboardStats(
        quizzes,
        attempts
      ),
    [quizzes, attempts]
  );

  const quizOptions = useMemo(() => {
    const options = new Map();

    attempts.forEach((attempt) => {
      if (!options.has(attempt.quizId)) {
        options.set(
          attempt.quizId,
          attempt.quizTitle
        );
      }
    });

    return Array.from(
      options,
      ([id, title]) => ({
        id,
        title,
      })
    );
  }, [attempts]);

  const filteredAttempts = useMemo(
    () =>
      quizFilter
        ? attempts.filter(
            (attempt) =>
              attempt.quizId === quizFilter
          )
        : attempts,
    [attempts, quizFilter]
  );

  const loading =
    quizzesData.loading ||
    attemptsData.loading;

  const error =
    quizzesData.error ||
    attemptsData.error;

  function refreshDashboard() {
    quizzesData.refresh();
    attemptsData.refresh();
  }

  return (
    <div className="container page-section">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>

          <p>
            Welcome,{" "}
            {user.displayName || "Quiz Player"}!
            Track your quiz performance.
          </p>
        </div>

        <button
          className="btn btn-secondary"
          onClick={refreshDashboard}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={refreshDashboard}
        />
      ) : (
        <>
          <div className="stats-grid">
            <StatCard
              icon={<ClipboardList size={23} />}
              label="Total Quizzes"
              value={stats.totalQuizzes}
              description="Created quizzes"
            />

            <StatCard
              icon={<CircleCheck size={23} />}
              label="Total Attempts"
              value={stats.totalAttempts}
              description="Completed quizzes"
            />

            <StatCard
              icon={<Target size={23} />}
              label="Average Accuracy"
              value={`${stats.averageAccuracy}%`}
              description="Across all attempts"
            />

            <StatCard
              icon={<CircleHelp size={23} />}
              label="Total Questions"
              value={stats.totalQuestions}
              description="Unique questions in quizzes"
            />
          </div>

          <div className="analytics-heading">
            <h2>Performance Overview</h2>

            <select
              aria-label="Filter performance by quiz"
              value={quizFilter}
              onChange={(event) =>
                setQuizFilter(event.target.value)
              }
            >
              <option value="">
                All attempts
              </option>

              {quizOptions.map((quiz) => (
                <option
                  key={quiz.id}
                  value={quiz.id}
                >
                  {quiz.title}
                </option>
              ))}
            </select>
          </div>

          <DashboardCharts
            attempts={filteredAttempts}
          />

          <AttemptHistory
            attempts={filteredAttempts}
            limit={5}
            title="Recent Attempts"
          />

          <div className="dashboard-bottom">
            <Link
              to="/profile"
              className="btn btn-secondary"
            >
              View Full History
            </Link>

            <Link
              to="/my-quizzes"
              className="btn btn-primary"
            >
              My Quizzes
            </Link>
          </div>
        </>
      )}
    </div>
  );
}