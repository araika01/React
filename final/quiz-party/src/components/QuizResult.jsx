import { Link } from "react-router-dom";

import {
  Trophy,
  CheckCircle,
  XCircle,
  RotateCcw,
  Save,
} from "lucide-react";

export default function QuizResult({
  quiz,
  result,
  saving,
  saved,
  error,
  onSave,
  onRestart,
}) {
  return (
    <div className="result-wrapper">
      <section className="result-card">
        <div className="result-heading">
          <Trophy size={52} />

          <h1>Quiz Completed!</h1>

          <p>{quiz.title}</p>
        </div>

        <div
          className="result-circle"
          style={{
            background: `conic-gradient(
              #9165c5 ${result.accuracy}%,
              #e9ddfb 0
            )`,
          }}
        >
          <div className="result-circle-inner">
            <strong>{result.accuracy}%</strong>
            <span>Accuracy</span>
          </div>
        </div>

        <div className="result-stats">
          <div className="result-stat">
            <strong>
              {result.correctCount}/
              {result.totalQuestions}
            </strong>
            <span>Correct</span>
          </div>

          <div className="result-stat">
            <strong>
              {result.score}/{result.maxScore}
            </strong>
            <span>Score</span>
          </div>

          <div className="result-stat">
            <strong>
              {result.totalQuestions -
                result.correctCount}
            </strong>
            <span>Incorrect</span>
          </div>
        </div>

        {saving && (
          <p className="result-status">
            Saving your result...
          </p>
        )}

        {saved && (
          <div
            className="result-saved"
            role="status"
          >
            <CheckCircle size={18} />
            Result saved successfully
          </div>
        )}

        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        {!saved && !saving && (
          <button
            className="btn btn-primary"
            onClick={onSave}
          >
            <Save size={18} />
            Save Result
          </button>
        )}

        <div className="result-actions">
          <button
            className="btn btn-secondary"
            onClick={onRestart}
            disabled={!saved || saving}
          >
            <RotateCcw size={17} />
            Try Again
          </button>

          <Link
            to="/my-quizzes"
            className="btn btn-primary"
          >
            My Quizzes
          </Link>
        </div>
      </section>

      <section className="review-section">
        <h2>Review Your Answers</h2>

        {result.answers.map((answer, index) => (
          <article
            key={answer.questionId}
            className="review-card"
          >
            <div className="review-heading">
              {answer.isCorrect ? (
                <CheckCircle
                  size={22}
                  color="#34734e"
                />
              ) : (
                <XCircle
                  size={22}
                  color="#bd4656"
                />
              )}

              <h3>
                {index + 1}. {answer.question}
              </h3>
            </div>

            <p>
              <strong>Your answer:</strong>{" "}
              {answer.selectedAnswer}
            </p>

            <p>
              <strong>Correct answer:</strong>{" "}
              {answer.correctAnswer}
            </p>

            <p className="review-explanation">
              {answer.explanation}
            </p>

            <small>
              {answer.points}/{answer.maxPoints}
              {" "}points
            </small>
          </article>
        ))}
      </section>
    </div>
  );
}