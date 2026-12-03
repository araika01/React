import { useEffect, useState } from "react";
import {
  Link,
  useParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowLeft,
  Save,
  LoaderCircle,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import useOnlineStatus from "../hooks/useOnlineStatus";
import {
  createQuiz,
  updateQuiz,
  fetchQuizById,
} from "../services/quizzesApi";
import QuestionPicker from "../components/QuestionPicker";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function QuizEditor() {
  const { id } = useParams();
  const { user } = useAuth();

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const isEditing = Boolean(id);
  const isOnline = useOnlineStatus();

  const initialQuestionId = Number(
    searchParams.get("questionId")
  );

  const [values, setValues] = useState({
    title: "",
    description: "",
    questionIds:
      Number.isInteger(initialQuestionId) &&
      initialQuestionId >= 1 &&
      initialQuestionId <= 150
        ? [initialQuestionId]
        : [],
  });

  const [loading, setLoading] = useState(isEditing);
  const [loadError, setLoadError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (!isEditing) return;

    let active = true;

    async function loadQuiz() {
      setLoading(true);
      setLoadError("");

      try {
        const quiz = await fetchQuizById(
          user.uid,
          id
        );

        if (active) {
          setValues({
            title: quiz.title,
            description: quiz.description,
            questionIds: quiz.questionIds,
          });
        }
      } catch (error) {
        if (active) {
          setLoadError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadQuiz();

    return () => {
      active = false;
    };
  }, [id, isEditing, user.uid, retryCount]);

  function updateField(name, value) {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSaveError("");
  }

  function validate() {
    const result = {};

    if (values.title.trim().length < 3) {
      result.title =
        "Title must contain at least 3 characters.";
    } else if (values.title.trim().length > 80) {
      result.title =
        "Title cannot exceed 80 characters.";
    }

    if (values.description.length > 300) {
      result.description =
        "Description cannot exceed 300 characters.";
    }

    if (values.questionIds.length === 0) {
      result.questionIds =
        "Select at least one question.";
    }

    if (values.questionIds.length > 50) {
      result.questionIds =
        "Select no more than 50 questions.";
    }

    return result;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    // Prevent saving while offline
    if (!isOnline) return;

    const validationErrors = validate();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      if (isEditing) {
        await updateQuiz(
          user.uid,
          id,
          values
        );
      } else {
        await createQuiz(
          user.uid,
          values
        );
      }

      navigate("/my-quizzes", {
        replace: true,
        state: {
          message: isEditing
            ? "Quiz updated successfully."
            : "Quiz created successfully.",
        },
      });
    } catch (error) {
      setSaveError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container page-section">
      <div className="editor-wrapper">

        <Link
          to="/my-quizzes"
          className="back-link"
        >
          <ArrowLeft size={18} />
          Back to My Quizzes
        </Link>

        <div className="catalog-heading">
          <h1>
            {isEditing ? "Edit Quiz" : "Create Quiz"}
          </h1>

          <p>
            Build your own quiz from the question catalog.
          </p>
        </div>

        {loading ? (
          <Loading />
        ) : loadError ? (
          <ErrorMessage
            message={loadError}
            onRetry={() =>
              setRetryCount((prev) => prev + 1)
            }
          />
        ) : (
          <form
            className="quiz-editor-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <section className="editor-card">

              <div className="form-group">
                <label htmlFor="quiz-title">
                  Quiz title
                </label>

                <input
                  id="quiz-title"
                  type="text"
                  maxLength={80}
                  placeholder="Enter quiz title"
                  value={values.title}
                  disabled={saving}
                  onChange={(e) =>
                    updateField("title", e.target.value)
                  }
                />

                {errors.title && (
                  <span className="field-error">
                    {errors.title}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="quiz-description">
                  Description
                </label>

                <textarea
                  id="quiz-description"
                  rows={4}
                  maxLength={300}
                  placeholder="Describe your quiz"
                  value={values.description}
                  disabled={saving}
                  onChange={(e) =>
                    updateField(
                      "description",
                      e.target.value
                    )
                  }
                />

                <small className="form-hint">
                  {values.description.length}/300
                </small>

                {errors.description && (
                  <span className="field-error">
                    {errors.description}
                  </span>
                )}
              </div>

            </section>

            <QuestionPicker
              selectedIds={values.questionIds}
              disabled={saving}
              onChange={(ids) =>
                updateField("questionIds", ids)
              }
            />

            {errors.questionIds && (
              <div className="form-error">
                {errors.questionIds}
              </div>
            )}

            {saveError && (
              <div
                className="form-error"
                role="alert"
              >
                {saveError}
              </div>
            )}

            {/* Offline warning */}

            {!isOnline && (
              <div
                className="form-error"
                role="status"
              >
                Connect to the internet to save your quiz.
              </div>
            )}

            <div className="editor-actions">

              <Link
                to="/my-quizzes"
                className="btn btn-secondary"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving || !isOnline}
              >
                {saving ? (
                  <LoaderCircle
                    size={18}
                    className="spinner"
                  />
                ) : (
                  <Save size={18} />
                )}

                {saving ? "Saving..." : "Save Quiz"}
              </button>

            </div>
          </form>
        )}
      </div>
    </div>
  );
}