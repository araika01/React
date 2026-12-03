import {
  useState,
  useEffect,
  useCallback,
} from "react";

import useAuth from "./useAuth";
import { fetchAttempts } from "../services/attemptsApi";

export default function useAttempts() {
  const { user } = useAuth();
  const userId = user?.uid;

  const [state, setState] = useState({
    userId: null,
    attempts: [],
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
        attempts: [],
        loading: true,
        error: null,
      });

      try {
        const attempts = await fetchAttempts(userId);

        if (active) {
          setState({
            userId,
            attempts,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (active) {
          setState({
            userId,
            attempts: [],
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
    attempts:
      state.userId === userId
        ? state.attempts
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