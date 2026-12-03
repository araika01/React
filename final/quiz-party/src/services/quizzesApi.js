import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";

function quizzesCollection(userId) {
  if (!userId) {
    throw new Error("Authentication required.");
  }

  return collection(
    db,
    "users",
    userId,
    "quizzes"
  );
}

function quizDocument(userId, quizId) {
  return doc(
    quizzesCollection(userId),
    quizId
  );
}

function formatQuiz(snapshot) {
  const data = snapshot.data();

  return {
    ...data,
    id: snapshot.id,
    createdAt:
      data.createdAt?.toDate().toISOString() || null,
    updatedAt:
      data.updatedAt?.toDate().toISOString() || null,
  };
}

function validateQuiz(values) {
  const title = values.title.trim();
  const description = values.description.trim();

  const questionIds = [
    ...new Set(values.questionIds),
  ];

  if (title.length < 3 || title.length > 80) {
    throw new Error(
      "Title must contain 3–80 characters."
    );
  }

  if (description.length > 300) {
    throw new Error(
      "Description cannot exceed 300 characters."
    );
  }

  if (
    questionIds.length < 1 ||
    questionIds.length > 50
  ) {
    throw new Error(
      "Select between 1 and 50 questions."
    );
  }

  if (
    questionIds.some(
      (id) =>
        !Number.isInteger(id) ||
        id < 1 ||
        id > 150
    )
  ) {
    throw new Error("Invalid question ID.");
  }

  return {
    title,
    description,
    questionIds,
  };
}


export async function fetchQuizzes(userId) {
  const quizzesQuery = query(
    quizzesCollection(userId),
    orderBy("updatedAt", "desc")
  );

  const snapshot = await getDocs(quizzesQuery);

  return snapshot.docs.map(formatQuiz);
}


export async function fetchQuizById(
  userId,
  quizId
) {
  const snapshot = await getDoc(
    quizDocument(userId, quizId)
  );

  if (!snapshot.exists()) {
    throw new Error("Quiz not found.");
  }

  return formatQuiz(snapshot);
}


export async function createQuiz(
  userId,
  values
) {
  const data = validateQuiz(values);

  const reference = await addDoc(
    quizzesCollection(userId),
    {
      ...data,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }
  );

  return reference.id;
}


export async function updateQuiz(
  userId,
  quizId,
  values
) {
  const data = validateQuiz(values);

  await updateDoc(
    quizDocument(userId, quizId),
    {
      ...data,
      updatedAt: serverTimestamp(),
    }
  );
}


export async function deleteQuiz(
  userId,
  quizId
) {
  await deleteDoc(
    quizDocument(userId, quizId)
  );
}