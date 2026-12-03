import {
  Link,
  useLocation,
} from "react-router-dom";

export default function QuestionCard({ question }) {
  const location = useLocation();

  return (
    <article className="question-card">
      <div className="question-card-top">
        <span className="question-category">
          {question.category}
        </span>

        <span
          className={`difficulty ${question.difficulty.toLowerCase()}`}
        >
          {question.difficulty}
        </span>
      </div>

      <h3>{question.question}</h3>

      <p className="question-subcategory">
        {question.subcategory}
      </p>

      <div className="question-meta">
        <span>{question.points} points</span>
        <span>·</span>
        <span>{question.type}</span>
      </div>

      <Link
        to={`/questions/${question.id}`}
        state={{
          from: location.pathname + location.search,
        }}
        className="btn btn-secondary"
      >
        View Details
      </Link>
    </article>
  );
}