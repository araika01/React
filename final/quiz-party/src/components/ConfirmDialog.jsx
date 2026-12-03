import { useEffect, useRef } from "react";
import { Trash2 } from "lucide-react";

export default function ConfirmDialog({
  title,
  message,
  loading,
  error,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      onCancel={(event) => {
        event.preventDefault();

        if (!loading) {
          onCancel();
        }
      }}
    >
      <div className="dialog-icon">
        <Trash2 size={26} />
      </div>

      <h2>{title}</h2>
      <p>{message}</p>

      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}

      <div className="dialog-actions">
        <button
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={loading}
          autoFocus
        >
          Cancel
        </button>

        <button
          className="btn btn-danger"
          onClick={onConfirm}
          disabled={loading}
        >
          {loading ? "Deleting..." : "Delete"}
        </button>
      </div>
    </dialog>
  );
}