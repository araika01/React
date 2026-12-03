import {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flag,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import useQuizGame from "../hooks/useQuizGame";

import {
  fetchQuizById,
} from "../services/quizzesApi";

import {
  fetchQuestionsByIds,
} from "../services/questionsApi";

import {
  createAttempt,
  generateAttemptId,
} from "../services/attemptsApi";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import QuizResult from "../components/QuizResult";

function QuizGame({ quiz, questions, userId }) {
  const game = useQuizGame(questions);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  const attemptIdRef = useRef(null);
  const savingRef = useRef(false);

  async function saveResult() {
    if (savingRef.current || saved) return;

    savingRef.current = true;

    setSaving(true);
    setSaveError("");

    try {
      if (!attemptIdRef.current) {
        attemptIdRef.current =
          generateAttemptId(userId);
      }

      await createAttempt(
        userId,
        attemptIdRef.current,
        {
          quizId: quiz.id,
          quizTitle: quiz.title,
          ...game.result,
        }
      );

      setSaved(true);
    } catch (error) {
      setSaveError(error.message);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  function handleFinish() {
    if (
      game.answeredCount !== game.totalQuestions
    ) {
      return;
    }

    game.finishQuiz();
    saveResult();
  }

  function handleRestart() {
    if (savingRef.current) return;

    attemptIdRef.current = null;

    setSaved(false);
    setSaveError("");

    game.restartQuiz();
  }

  if (game.finished) {
    return (
      <QuizResult
        quiz={quiz}
        result={game.result}
        saving={saving}
        saved={saved}
        error={saveError}
        onSave={saveResult}
        onRestart={handleRestart}
      />
    );
  }

  const question = game.currentQuestion;

  return (
    <div className="game-wrapper">
      <Link
        to="/my-quizzes"
        className="back-link"
      >
        <ArrowLeft size={18} />
        Back to My Quizzes
      </Link>

      <div className="game-heading">
        <h1>{quiz.title}</h1>

        <span>
          {game.currentIndex + 1} /{" "}
          {game.totalQuestions}
        </span>
      </div>

      <div
        className="game-progress"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={game.progress}
      >
        <div
          style={{
            width: `${game.progress}%`,
          }}
        />
      </div>

      <p className="game-progress-text">
        {game.answeredCount} of{" "}
        {game.totalQuestions} answered
      </p>

      <article className="game-card">
        <div className="details-top">
          <span className="question-category">
            {question.category}
          </span>

          <span
            className={`difficulty ${question.difficulty.toLowerCase()}`}
          >
            {question.difficulty}
          </span>
        </div>

        <h2>{question.question}</h2>

        <p className="game-points">
          {question.points} points
        </p>

        <div
          className="game-options"
          role="group"
          aria-label="Answer options"
        >
          {question.options.map(
            (option, index) => {
              const selected =
                game.selectedAnswer === option;

              return (
                <button
                  type="button"
                  key={option}
                  aria-pressed={selected}
                  className={`game-option ${
                    selected ? "selected" : ""
                  }`}
                  onClick={() =>
                    game.selectAnswer(
                      question.id,
                      option
                    )
                  }
                >
                  <span className="option-letter">
                    {String.fromCharCode(
                      65 + index
                    )}
                  </span>

                  <span>{option}</span>

                  {selected && (
                    <Check
                      size={20}
                      className="game-check"
                    />
                  )}
                </button>
              );
            }
          )}
        </div>

        <div className="game-actions">
          <button
            className="btn btn-secondary"
            disabled={game.currentIndex === 0}
            onClick={game.previousQuestion}
          >
            <ArrowLeft size={17} />
            Previous
          </button>

          {game.isLastQuestion ? (
            <button
              className="btn btn-primary"
              disabled={
                game.answeredCount !==
                game.totalQuestions
              }
              onClick={handleFinish}
            >
              <Flag size={17} />
              Finish Quiz
            </button>
          ) : (
            <button
              className="btn btn-primary"
              disabled={
                game.selectedAnswer === undefined
              }
              onClick={game.nextQuestion}
            >
              Next Question
              <ArrowRight size={17} />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

export default function PlayQuiz() {
  const { id } = useParams();
  const { user } = useAuth();

  const userId = user.uid;
  const loadKey = `${userId}:${id}`;

  const [state, setState] = useState({
    key: null,
    quiz: null,
    questions: [],
    loading: true,
    error: null,
  });

  const [retryCount, setRetryCount] =
    useState(0);

  useEffect(() => {
    let active = true;

    async function loadQuiz() {
      setState({
        key: loadKey,
        quiz: null,
        questions: [],
        loading: true,
        error: null,
      });

      try {
        const quiz = await fetchQuizById(
          userId,
          id
        );

        const questions =
          await fetchQuestionsByIds(
            quiz.questionIds
          );

        if (questions.length === 0) {
          throw new Error(
            "This quiz has no questions."
          );
        }

        if (active) {
          setState({
            key: loadKey,
            quiz,
            questions,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (active) {
          setState({
            key: loadKey,
            quiz: null,
            questions: [],
            loading: false,
            error: error.message,
          });
        }
      }
    }

    loadQuiz();

    return () => {
      active = false;
    };
  }, [id, userId, loadKey, retryCount]);

  return (
    <div className="container page-section">
      {state.loading || state.key !== loadKey ? (
        <Loading />
      ) : state.error ? (
        <>
          <ErrorMessage
            message={state.error}
            onRetry={() =>
              setRetryCount((prev) => prev + 1)
            }
          />

          <Link
            to="/my-quizzes"
            className="back-link"
          >
            Back to My Quizzes
          </Link>
        </>
      ) : (
        <QuizGame
          key={loadKey}
          quiz={state.quiz}
          questions={state.questions}
          userId={userId}
        />
      )}
    </div>
  );
}