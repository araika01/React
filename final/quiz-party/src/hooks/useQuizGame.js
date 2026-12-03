import {
  useState,
  useMemo,
  useCallback,
} from "react";

export default function useQuizGame(questions) {
  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [answers, setAnswers] = useState({});

  const [finished, setFinished] =
    useState(false);

  const currentQuestion =
    questions[currentIndex];

  const totalQuestions = questions.length;

  const answeredCount = questions.filter(
    (question) =>
      answers[question.id] !== undefined
  ).length;

  const progress = totalQuestions
    ? Math.round(
        (answeredCount / totalQuestions) * 100
      )
    : 0;

  const selectedAnswer = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;

  const isLastQuestion =
    currentIndex === totalQuestions - 1;

  const selectAnswer = useCallback(
    (questionId, answer) => {
      if (finished) return;

      setAnswers((prev) => ({
        ...prev,
        [questionId]: answer,
      }));
    },
    [finished]
  );

  function nextQuestion() {
    if (selectedAnswer === undefined) return;

    setCurrentIndex((prev) =>
      Math.min(prev + 1, totalQuestions - 1)
    );
  }

  function previousQuestion() {
    setCurrentIndex((prev) =>
      Math.max(prev - 1, 0)
    );
  }

  const result = useMemo(() => {
    const detailedAnswers = questions.map(
      (question) => {
        const selected =
          answers[question.id] ?? null;

        const isCorrect =
          selected === question.correctAnswer;

        return {
          questionId: question.id,
          question: question.question,
          category: question.category,
          difficulty: question.difficulty,
          selectedAnswer: selected,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
          isCorrect,
          points: isCorrect
            ? question.points
            : 0,
          maxPoints: question.points,
        };
      }
    );

    const correctCount = detailedAnswers.filter(
      (answer) => answer.isCorrect
    ).length;

    const score = detailedAnswers.reduce(
      (sum, answer) => sum + answer.points,
      0
    );

    const maxScore = questions.reduce(
      (sum, question) => sum + question.points,
      0
    );

    const accuracy = totalQuestions
      ? Math.round(
          (correctCount / totalQuestions) * 100
        )
      : 0;

    return {
      answers: detailedAnswers,
      totalQuestions,
      correctCount,
      score,
      maxScore,
      accuracy,
    };
  }, [questions, answers, totalQuestions]);

  function finishQuiz() {
    if (
      totalQuestions > 0 &&
      answeredCount === totalQuestions
    ) {
      setFinished(true);
    }
  }

  function restartQuiz() {
    setCurrentIndex(0);
    setAnswers({});
    setFinished(false);
  }

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    selectedAnswer,
    answeredCount,
    progress,
    isLastQuestion,
    finished,
    result,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    finishQuiz,
    restartQuiz,
  };
}