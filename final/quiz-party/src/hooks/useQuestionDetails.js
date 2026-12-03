import { useEffect, useState } from "react";
import { fetchQuestionById } from "../services/questionsApi";
import { getCache, setCache, } from "../services/cacheService";

export default function useQuestionDetails(id) {
  const [state, setState] = useState({
    id: null,
    question: null,
    loading: true,
    error: null,
  });

  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    const key = `question-details-${id}`;

    async function loadQuestion() {
      const cached = getCache(key);

      if (cached) {
        setState({
          id,
          question: cached,
          loading: false,
          error: null,
        });

        return;
      }

      setState({
        id,
        question: null,
        loading: true,
        error: null,
      });

      try {
        const result = await fetchQuestionById(id);

        setCache(key, result);

        if (active) {
          setState({
            id,
            question: result,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (active) {
          setState({
            id,
            question: null,
            loading: false,
            error: err.message,
          });
        }
      }
    }

    loadQuestion();

    return () => {
      active = false;
    };
  }, [id, retryCount]);

  function retry() {
    setRetryCount((prev) => prev + 1);
  }

  return {
    question: state.id === id ? state.question : null,
    loading: state.id !== id || state.loading,
    error: state.id === id ? state.error : null,
    retry,
  };
}