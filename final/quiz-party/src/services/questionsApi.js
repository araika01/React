import { questions } from "../data/questions";

const delay = (ms = 350) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const difficultyOrder = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

export async function fetchQuestions(params = {}) {
  await delay();

  const {
    search = "",
    category = "",
    subcategory = "",
    difficulty = "",
    type = "",
    points = "",
    sort = "id",
    order = "asc",
    page = 1,
    pageSize = 12,
  } = params;

  let result = [...questions];

  const query = search.trim().toLowerCase();

  if (query) {
    result = result.filter((item) =>
      item.question.toLowerCase().includes(query)
    );
  }

  if (category) {
    result = result.filter(
      (item) => item.category === category
    );
  }

  if (subcategory) {
    result = result.filter(
      (item) => item.subcategory === subcategory
    );
  }

  
  if (difficulty) {
    result = result.filter(
      (item) => item.difficulty === difficulty
    );
  }

  if (type) {
    result = result.filter(
      (item) => item.type === type
    );
  }

  if (points !== "") {
    result = result.filter(
      (item) => item.points === Number(points)
    );
  }

  
  const allowedSorts = [
    "id",
    "question",
    "difficulty",
    "points",
  ];

  const sortField = allowedSorts.includes(sort)
    ? sort
    : "id";

  result.sort((a, b) => {
    let first = a[sortField];
    let second = b[sortField];

    if (sortField === "difficulty") {
      first = difficultyOrder[first];
      second = difficultyOrder[second];
    }

    const comparison =
      typeof first === "string"
        ? first.localeCompare(second)
        : first - second;

    return order === "desc"
      ? -comparison
      : comparison;
  });

  const total = result.length;

  const size = [6, 12, 24, 48].includes(Number(pageSize))
    ? Number(pageSize)
    : 12;

  const totalPages = Math.max(
    1,
    Math.ceil(total / size)
  );

  const currentPage = Math.min(
    totalPages,
    Math.max(1, Math.floor(Number(page)) || 1)
  );

  const start = (currentPage - 1) * size;

  return {
    items: result.slice(start, start + size),
    total,
    page: currentPage,
    pageSize: size,
    totalPages,
  };
}

export async function fetchQuestionById(id) {
  await delay(250);

  const question = questions.find(
    (item) => item.id === Number(id)
  );

  if (!question) {
    throw new Error("Question not found.");
  }

  return question;
}

export async function fetchFilterOptions() {
  await delay(150);

  return {
    categories: [
      ...new Set(questions.map((q) => q.category)),
    ],
    subcategories: [
      ...new Set(questions.map((q) => q.subcategory)),
    ],
    difficulties: ["Easy", "Medium", "Hard"],
    types: ["Multiple Choice", "True / False"],
    points: [
      ...new Set(questions.map((q) => q.points)),
    ].sort((a, b) => a - b),
  };
}

export async function fetchQuestionsByIds(ids) {
  await delay(300);

  const result = ids.map((id) => {
    const question = questions.find(
      (item) => item.id === Number(id)
    );

    if (!question) {
      throw new Error(`Question ${id} not found.`);
    }

    return question;
  });

  return result;
}