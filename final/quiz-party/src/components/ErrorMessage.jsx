import { CircleAlert } from "lucide-react";

export default function ErrorMessage({
  message,
  onRetry,
}) {
  return (
    <div className="state-container" role="alert">
      <CircleAlert size={36} color="#c45b65" />

      <h3>Something went wrong</h3>

      <p>{message}</p>

      {onRetry && (
        <button
          className="btn btn-primary"
          onClick={onRetry}
        >
          Try again
        </button>
      )}
    </div>
  );
}