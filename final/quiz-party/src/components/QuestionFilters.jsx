import { Search, RotateCcw } from "lucide-react";

const filters = [
  {
    name: "category",
    label: "All categories",
    options: "categories",
  },
  {
    name: "subcategory",
    label: "All subcategories",
    options: "subcategories",
  },
  {
    name: "difficulty",
    label: "All difficulties",
    options: "difficulties",
  },
  {
    name: "type",
    label: "All types",
    options: "types",
  },
  {
    name: "points",
    label: "All points",
    options: "points",
  },
];

export default function QuestionFilters({
  params,
  options,
  onChange,
  onReset,
}) {
  return (
    <div className="filters-panel">
      <div className="search-field">
        <Search size={20} />

        <input
          type="search"
          placeholder="Search questions..."
          aria-label="Search questions"
          value={params.search}
          onChange={(e) =>
            onChange("search", e.target.value)
          }
        />
      </div>

      <div className="filters-grid">
        {filters.map((filter) => (
          <select
            key={filter.name}
            aria-label={filter.label}
            value={params[filter.name]}
            onChange={(e) =>
              onChange(filter.name, e.target.value)
            }
          >
            <option value="">
              {filter.label}
            </option>

            {(options[filter.options] || []).map(
              (option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              )
            )}
          </select>
        ))}

        <select
          aria-label="Sort questions"
          value={params.sort}
          onChange={(e) =>
            onChange("sort", e.target.value)
          }
        >
          <option value="id">Default sorting</option>
          <option value="question">Question name</option>
          <option value="difficulty">Difficulty</option>
          <option value="points">Points</option>
        </select>

        <select
          aria-label="Sort order"
          value={params.order}
          onChange={(e) =>
            onChange("order", e.target.value)
          }
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>

        <select
          aria-label="Questions per page"
          value={params.pageSize}
          onChange={(e) =>
            onChange("pageSize", e.target.value)
          }
        >
          <option value="6">6 per page</option>
          <option value="12">12 per page</option>
          <option value="24">24 per page</option>
          <option value="48">48 per page</option>
        </select>

        <button
          className="btn btn-secondary"
          onClick={onReset}
        >
          <RotateCcw size={16} />
          Reset filters
        </button>
      </div>
    </div>
  );
}