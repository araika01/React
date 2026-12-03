import { Link } from "react-router-dom";
import {
  ClipboardList,
  Play,
  Pencil,
  Trash2,
} from "lucide-react";

export default function QuizCard({
  quiz,
  onDelete,
}) {
  return (
    <article className="quiz-card">
      <div className="quiz-card-icon">
        <ClipboardList size={26} />
      </div>

      <h3>{quiz.title}</h3>

      <p className="quiz-description">
        {quiz.description || "No description"}
      </p>

      <div className="quiz-card-meta">
        <span>
          {quiz.questionIds.length} questions
        </span>

        <span>
          {quiz.updatedAt
            ? new Date(
                quiz.updatedAt
              ).toLocaleDateString()
            : ""}
        </span>
      </div>

      <div className="quiz-card-actions">
        <Link
          to={`/my-quizzes/${quiz.id}/play`}
          className="btn btn-primary"
        >
          <Play size={17} />
          Play
        </Link>

        <Link
          to={`/my-quizzes/${quiz.id}/edit`}
          className="icon-button"
          aria-label={`Edit ${quiz.title}`}
        >
          <Pencil size={18} />
        </Link>

        <button
          className="icon-button danger"
          aria-label={`Delete ${quiz.title}`}
          onClick={() => onDelete(quiz)}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}