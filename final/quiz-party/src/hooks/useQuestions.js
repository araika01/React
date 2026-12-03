import { useEffect, useState } from "react";
import { fetchQuestions } from "../services/questionsApi";
import { getCache, setCache, } from "../services/cacheService";

export default function useQuestions(params) {
  const key = JSON.stringify(params);

  const [state, setState] = useState({
    key: null,
    data: null,
    loading: true,
    error: null,
  });

  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadQuestions() {
      const cached = getCache(key);

      if (cached) {
        setState({
          key,
          data: cached,
          loading: false,
          error: null,
        });
        return;
      }

      setState({
        key,
        data: null,
        loading: true,
        error: null,
      });

      try {
        const result = await fetchQuestions(
          JSON.parse(key)
        );

        setCache(key, result);

        if (active) {
          setState({
            key,
            data: result,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (active) {
          setState({
            key,
            data: null,
            loading: false,
            error: err.message,
          });
        }
      }
    }

    loadQuestions();

    return () => {
      active = false;
    };
  }, [key, retryCount]);

  function retry() {
    setRetryCount((prev) => prev + 1);
  }

  return {
    data: state.key === key ? state.data : null,
    loading: state.key !== key || state.loading,
    error: state.key === key ? state.error : null,
    retry,
  };
}