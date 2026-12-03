import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";

function attemptsCollection(userId) {
  if (!userId) {
    throw new Error("Authentication required.");
  }

  return collection(
    db,
    "users",
    userId,
    "attempts"
  );
}

export function generateAttemptId(userId) {
  return doc(attemptsCollection(userId)).id;
}

export async function createAttempt(
  userId,
  attemptId,
  result
) {
  const reference = doc(
    attemptsCollection(userId),
    attemptId
  );

  const existing = await getDoc(reference);

  if (existing.exists()) {
    return existing.id;
  }

  await setDoc(reference, {
    ...result,
    userId,
    createdAt: serverTimestamp(),
  });

  return reference.id;
}

export async function fetchAttempts(userId) {
  const attemptsQuery = query(
    attemptsCollection(userId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(attemptsQuery);

  return snapshot.docs.map((item) => {
    const data = item.data();

    return {
      ...data,
      id: item.id,
      createdAt:
        data.createdAt?.toDate().toISOString() ||
        null,
    };
  });
}