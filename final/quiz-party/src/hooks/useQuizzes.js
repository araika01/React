import {
  useState,
  useEffect,
  useCallback,
} from "react";

import useAuth from "./useAuth";

import {
  fetchQuizzes,
} from "../services/quizzesApi";

export default function useQuizzes() {
  const { user } = useAuth();
  const userId = user?.uid;

  const [state, setState] = useState({
    userId: null,
    quizzes: [],
    loading: true,
    error: null,
  });

  const [version, setVersion] = useState(0);

  const refresh = useCallback(() => {
    setVersion((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!userId) return;

    let active = true;

    async function load() {
      setState({
        userId,
        quizzes: [],
        loading: true,
        error: null,
      });

      try {
        const quizzes = await fetchQuizzes(userId);

        if (active) {
          setState({
            userId,
            quizzes,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (active) {
          setState({
            userId,
            quizzes: [],
            loading: false,
            error: error.message,
          });
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [userId, version]);

  return {
    quizzes:
      state.userId === userId
        ? state.quizzes
        : [],

    loading:
      Boolean(userId) &&
      (state.userId !== userId || state.loading),

    error:
      state.userId === userId
        ? state.error
        : null,

    refresh,
  };
}