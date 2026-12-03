import { ChevronLeft, ChevronRight, } from "lucide-react";

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  ).filter(
    (number) =>
      number === 1 ||
      number === totalPages ||
      Math.abs(number - page) <= 2
  );

  return (
    <nav
      className="pagination"
      aria-label="Pagination"
    >
      <button
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft size={18} />
      </button>

      {pages.map((number, index) => (
        <span className="pagination-item" key={number}>
          {index > 0 &&
            number - pages[index - 1] > 1 && (
              <span>...</span>
            )}

          <button
            className={page === number ? "active" : ""}
            aria-current={
              page === number ? "page" : undefined
            }
            onClick={() => onPageChange(number)}
          >
            {number}
          </button>
        </span>
      ))}

      <button
        aria-label="Next page"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}