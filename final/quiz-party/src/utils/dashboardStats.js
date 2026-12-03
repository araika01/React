export function calculateDashboardStats(
  quizzes,
  attempts
) {
  const totalQuizzes = quizzes.length;
  const totalAttempts = attempts.length;

  const averageAccuracy = totalAttempts
    ? Math.round(
        attempts.reduce(
          (sum, attempt) =>
            sum + attempt.accuracy,
          0
        ) / totalAttempts
      )
    : 0;

  const totalQuestions = new Set(
    quizzes.flatMap(
      (quiz) => quiz.questionIds
    )
  ).size;

  const bestAccuracy = totalAttempts
    ? Math.max(
        ...attempts.map(
          (attempt) => attempt.accuracy
        )
      )
    : 0;

  const totalAnswered = attempts.reduce(
    (sum, attempt) =>
      sum + attempt.totalQuestions,
    0
  );

  return {
    totalQuizzes,
    totalAttempts,
    averageAccuracy,
    totalQuestions,
    bestAccuracy,
    totalAnswered,
  };
}

export function getCategoryStats(attempts) {
  const categories = {};

  attempts.forEach((attempt) => {
    attempt.answers.forEach((answer) => {
      const category = answer.category;

      if (!categories[category]) {
        categories[category] = {
          category,
          total: 0,
          correct: 0,
        };
      }

      categories[category].total += 1;

      if (answer.isCorrect) {
        categories[category].correct += 1;
      }
    });
  });

  return Object.values(categories).map(
    (item) => ({
      ...item,
      accuracy: Math.round(
        (item.correct / item.total) * 100
      ),
    })
  );
}

export function getDifficultyStats(attempts) {
  const counts = {
    Easy: 0,
    Medium: 0,
    Hard: 0,
  };

  attempts.forEach((attempt) => {
    attempt.answers.forEach((answer) => {
      if (answer.difficulty in counts) {
        counts[answer.difficulty] += 1;
      }
    });
  });

  return Object.entries(counts).map(
    ([name, value]) => ({
      name,
      value,
    })
  );
}