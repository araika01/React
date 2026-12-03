import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import QuestionCard from "../components/QuestionCard";
import QuestionFilters from "../components/QuestionFilters";
import Pagination from "../components/Pagination";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

import useDebounce from "../hooks/useDebounce";
import useQuestions from "../hooks/useQuestions";

import { fetchFilterOptions } from "../services/questionsApi";

export default function Questions() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const [options, setOptions] = useState({});
  const [optionsError, setOptionsError] = useState(null);
  const [optionsRetry, setOptionsRetry] = useState(0);

  const params = {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    subcategory: searchParams.get("subcategory") || "",
    difficulty: searchParams.get("difficulty") || "",
    type: searchParams.get("type") || "",
    points: searchParams.get("points") || "",
    sort: searchParams.get("sort") || "id",
    order: searchParams.get("order") || "asc",
    page: searchParams.get("page") || "1",
    pageSize: searchParams.get("pageSize") || "12",
  };

  const debouncedSearch = useDebounce(
    params.search,
    400
  );

  const { data, loading, error, retry } =
    useQuestions({
      ...params,
      search: debouncedSearch,
    });

  useEffect(() => {
    let active = true;

    fetchFilterOptions()
      .then((result) => {
        if (active) {
          setOptions(result);
          setOptionsError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setOptionsError(err.message);
        }
      });

    return () => {
      active = false;
    };
  }, [optionsRetry]);

  function handleChange(name, value) {
    const next = new URLSearchParams(searchParams);

    if (value === "") {
      next.delete(name);
    } else {
      next.set(name, value);
    }

    if (name !== "page") {
      next.set("page", "1");
    }

    if (name === "category") {
      next.delete("subcategory");
    }

    setSearchParams(next, {
      replace: name === "search",
    });
  }

  function resetFilters() {
    setSearchParams({});
  }

  function changePage(page) {
    handleChange("page", String(page));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  const isLoading =
    loading || params.search !== debouncedSearch;

  return (
    <div className="container page-section">
      <div className="catalog-heading">
        <h1>Questions</h1>

        <p>
          Find questions for your personal quizzes.
        </p>
      </div>

      <QuestionFilters
        params={params}
        options={options}
        onChange={handleChange}
        onReset={resetFilters}
      />

      {optionsError && (
        <ErrorMessage
          message={optionsError}
          onRetry={() =>
            setOptionsRetry((prev) => prev + 1)
          }
        />
      )}

      {isLoading ? (
        <div
          className="questions-grid"
          role="status"
          aria-label="Loading questions"
        >
          {Array.from({ length: 6 }, (_, index) => (
            <div
              className="question-skeleton"
              key={index}
            >
              <div className="skeleton-line short" />
              <div className="skeleton-line" />
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
              <div className="skeleton-button" />
            </div>
          ))}
        </div>
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={retry}
        />
      ) : data?.items.length === 0 ? (
        <EmptyState onReset={resetFilters} />
      ) : data ? (
        <>
          <div className="catalog-results">
            <p>{data.total} questions found</p>

            <span>
              Page {data.page} of {data.totalPages}
            </span>
          </div>

          <div className="questions-grid">
            {data.items.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
              />
            ))}
          </div>

          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onPageChange={changePage}
          />
        </>
      ) : null}
    </div>
  );
}