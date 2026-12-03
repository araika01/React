import { SearchX } from "lucide-react";

export default function EmptyState({
  title = "No questions found",
  message = "Try changing your search or filters.",
  onReset,
}) {
  return (
    <div className="state-container">
      <SearchX size={42} color="#9165c5" />

      <h3>{title}</h3>

      <p>{message}</p>

      {onReset && (
        <button
          className="btn btn-secondary"
          onClick={onReset}
        >
          Reset filters
        </button>
      )}
    </div>
  );
}