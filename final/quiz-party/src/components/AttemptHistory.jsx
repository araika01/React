import {
  ChevronDown,
  ClipboardList,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function AttemptHistory({
  attempts,
  limit,
  title = "Attempt History",
}) {
  const visibleAttempts = limit
    ? attempts.slice(0, limit)
    : attempts;

  return (
    <section className="history-section">
      <h2>{title}</h2>

      {visibleAttempts.length === 0 ? (
        <div className="history-empty">
          <ClipboardList size={36} />

          <p>No completed quizzes yet.</p>
        </div>
      ) : (
        <div className="history-list">
          {visibleAttempts.map((attempt) => (
            <details
              key={attempt.id}
              className="history-item"
            >
              <summary className="history-summary">
                <div className="history-info">
                  <strong>
                    {attempt.quizTitle}
                  </strong>

                  <small>
                    {attempt.createdAt
                      ? new Date(
                          attempt.createdAt
                        ).toLocaleString()
                      : "Date unavailable"}
                  </small>
                </div>

                <div className="history-score">
                  <strong>
                    {attempt.accuracy}%
                  </strong>

                  <small>
                    {attempt.score}/
                    {attempt.maxScore} points
                  </small>
                </div>

                <ChevronDown size={18} />
              </summary>

              <div className="history-details">
                <p>
                  Correct answers:{" "}
                  {attempt.correctCount}/
                  {attempt.totalQuestions}
                </p>

                {attempt.answers.map((answer) => (
                  <div
                    key={answer.questionId}
                    className="history-answer"
                  >
                    {answer.isCorrect ? (
                      <CheckCircle
                        size={19}
                        color="#34734e"
                      />
                    ) : (
                      <XCircle
                        size={19}
                        color="#bd4656"
                      />
                    )}

                    <div>
                      <strong>
                        {answer.question}
                      </strong>

                      <p>
                        Your answer:{" "}
                        {answer.selectedAnswer}
                      </p>

                      <p>
                        Correct answer:{" "}
                        {answer.correctAnswer}
                      </p>

                      <small>
                        {answer.points}/
                        {answer.maxPoints} points
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}