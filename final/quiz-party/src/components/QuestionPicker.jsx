import {
  useState,
  useEffect,
} from "react";

import { Search } from "lucide-react";

import useDebounce from "../hooks/useDebounce";
import useQuestions from "../hooks/useQuestions";

import {
  fetchFilterOptions,
} from "../services/questionsApi";

import Pagination from "./Pagination";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";
import EmptyState from "./EmptyState";

export default function QuestionPicker({
  selectedIds,
  onChange,
  disabled = false,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [categories, setCategories] = useState([]);
  const [filterError, setFilterError] = useState("");

  const debouncedSearch = useDebounce(search, 400);

  const {
    data,
    loading,
    error,
    retry,
  } = useQuestions({
    search: debouncedSearch,
    category,
    page,
    pageSize: 6,
  });

  useEffect(() => {
    let active = true;

    fetchFilterOptions()
      .then((options) => {
        if (active) {
          setCategories(options.categories);
        }
      })
      .catch((error) => {
        if (active) {
          setFilterError(error.message);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  function toggleQuestion(id) {
    if (disabled) return;

    if (selectedIds.includes(id)) {
      onChange(
        selectedIds.filter(
          (item) => item !== id
        )
      );
    } else if (selectedIds.length < 50) {
      onChange([...selectedIds, id]);
    }
  }

  return (
    <section className="picker-section">
      <div className="picker-heading">
        <h2>Select Questions</h2>

        <span>
          {selectedIds.length} / 50 selected
        </span>
      </div>

      <div className="picker-filters">
        <div className="search-field">
          <Search size={18} />

          <input
            type="search"
            aria-label="Search available questions"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <select
          aria-label="Question category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="">
            All categories
          </option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {filterError && (
        <p className="field-error">
          {filterError}
        </p>
      )}

      {selectedIds.length > 0 && (
        <div className="selected-summary">
          <span>
            {selectedIds.length} questions selected
          </span>

          <button
            type="button"
            disabled={disabled}
            onClick={() => onChange([])}
          >
            Clear selection
          </button>
        </div>
      )}

      {loading || search !== debouncedSearch ? (
        <Loading />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={retry}
        />
      ) : data?.items.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="picker-list">
            {data?.items.map((question) => {
              const selected =
                selectedIds.includes(question.id);

              return (
                <label
                  key={question.id}
                  className={`picker-item ${
                    selected ? "selected" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    disabled={
                      disabled ||
                      (!selected &&
                        selectedIds.length >= 50)
                    }
                    onChange={() =>
                      toggleQuestion(question.id)
                    }
                  />

                  <div className="picker-item-content">
                    <strong>
                      {question.question}
                    </strong>

                    <small>
                      {question.category} ·{" "}
                      {question.difficulty} ·{" "}
                      {question.points} points
                    </small>
                  </div>
                </label>
              );
            })}
          </div>

          {data && (
            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </section>
  );
}