import { useState } from "react";
import {
  Link,
  useParams,
  useLocation,
} from "react-router-dom";

import {
  ArrowLeft,
  CheckCircle,
  Eye,
  EyeOff,
  Lightbulb,
  CircleHelp,
} from "lucide-react";

import useQuestionDetails from "../hooks/useQuestionDetails";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function QuestionDetails() {
  const { id } = useParams();
  const location = useLocation();

  const { question, loading, error, retry } =
    useQuestionDetails(id);

  const [revealedId, setRevealedId] = useState(null);

  const showAnswer = revealedId === id;

  const backUrl = location.state?.from || "/questions";

  return (
    <div className="container page-section">
      <div className="details-wrapper">
        <Link to={backUrl} className="back-link">
          <ArrowLeft size={18} />
          Back to Questions
        </Link>

        {loading ? (
          <Loading />
        ) : error === "Question not found." ? (
          <div className="state-container">
            <CircleHelp size={48} color="#9165c5" />

            <h2>Question not found</h2>

            <p>
              This question does not exist.
            </p>

            <Link
              to="/questions"
              className="btn btn-primary"
            >
              Browse Questions
            </Link>
          </div>
        ) : error ? (
          <ErrorMessage
            message={error}
            onRetry={retry}
          />
        ) : question ? (
          <article className="details-card">
            <div className="details-top">
              <span className="question-category">
                {question.category} / {question.subcategory}
              </span>

              <span
                className={`difficulty ${question.difficulty.toLowerCase()}`}
              >
                {question.difficulty}
              </span>
            </div>

            <h1>{question.question}</h1>

            <div className="details-meta">
              <span>Question #{question.id}</span>
              <span>{question.type}</span>
              <span>{question.points} points</span>
            </div>

            <div className="details-divider" />

            <h3>Answer options</h3>

            <div className="answer-options">
              {question.options.map((option, index) => {
                const isCorrect =
                  showAnswer &&
                  option === question.correctAnswer;

                return (
                  <div
                    key={option}
                    className={`answer-option ${
                      isCorrect ? "correct" : ""
                    }`}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span>{option}</span>

                    {isCorrect && (
                      <CheckCircle
                        size={20}
                        className="correct-icon"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <button
              className="btn btn-primary reveal-button"
              onClick={() =>
                setRevealedId(showAnswer ? null : id)
              }
              aria-expanded={showAnswer}
            >
              {showAnswer ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}

              {showAnswer
                ? "Hide correct answer"
                : "Show correct answer"}
            </button>

            {showAnswer && (
              <div className="explanation-box">
                <div className="explanation-heading">
                  <Lightbulb size={22} />
                  <h3>Explanation</h3>
                </div>

                <p>
                  <strong>Correct answer:</strong>{" "}
                  {question.correctAnswer}
                </p>

                <p>{question.explanation}</p>
              </div>
            )}
            <Link
              to={`/my-quizzes/new?questionId=${question.id}`}
              className="btn btn-secondary add-to-quiz"
            >
              Create Quiz with This Question
            </Link>
          </article>
        ) : null}
      </div>
    </div>
  );
}