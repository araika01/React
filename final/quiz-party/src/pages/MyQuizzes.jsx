import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus, ClipboardList } from "lucide-react";

import useAuth from "../hooks/useAuth";
import useQuizzes from "../hooks/useQuizzes";

import {
  deleteQuiz,
} from "../services/quizzesApi";

import QuizCard from "../components/QuizCard";
import ConfirmDialog from "../components/ConfirmDialog";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function MyQuizzes() {
  const { user } = useAuth();

  const location = useLocation();

  const {
    quizzes,
    loading,
    error,
    refresh,
  } = useQuizzes();

  const [selectedQuiz, setSelectedQuiz] =
    useState(null);

  const [deleting, setDeleting] =
    useState(false);

  const [deleteError, setDeleteError] =
    useState("");

  const [success, setSuccess] = useState(
    location.state?.message || ""
  );

  function openDeleteDialog(quiz) {
    setSelectedQuiz(quiz);
    setDeleteError("");
    setSuccess("");
  }

  async function handleDelete() {
    if (!selectedQuiz || deleting) return;

    setDeleting(true);
    setDeleteError("");

    try {
      await deleteQuiz(
        user.uid,
        selectedQuiz.id
      );

      setSelectedQuiz(null);

      setSuccess(
        "Quiz deleted successfully."
      );

      refresh();
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="container page-section">
      <div className="page-heading">
        <div>
          <h1>My Quizzes</h1>

          <p>
            Create and manage your personal quizzes.
          </p>
        </div>

        <Link
          to="/my-quizzes/new"
          className="btn btn-primary"
        >
          <Plus size={19} />
          Create Quiz
        </Link>
      </div>

      {success && (
        <div
          className="success-message"
          role="status"
        >
          {success}
        </div>
      )}

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={refresh}
        />
      ) : quizzes.length === 0 ? (
        <div className="state-container">
          <ClipboardList
            size={48}
            color="#9165c5"
          />

          <h3>No quizzes yet</h3>

          <p>
            Create your first quiz using
            questions from the catalog.
          </p>

          <Link
            to="/my-quizzes/new"
            className="btn btn-primary"
          >
            <Plus size={18} />
            Create your first quiz
          </Link>
        </div>
      ) : (
        <div className="quizzes-grid">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz.id}
              quiz={quiz}
              onDelete={openDeleteDialog}
            />
          ))}
        </div>
      )}

      {selectedQuiz && (
        <ConfirmDialog
          title="Delete quiz?"
          message={`Are you sure you want to delete "${selectedQuiz.title}"?`}
          loading={deleting}
          error={deleteError}
          onConfirm={handleDelete}
          onCancel={() => setSelectedQuiz(null)}
        />
      )}
    </div>
  );
}