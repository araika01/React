import {
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useNetworkStatus } from "../context/NetworkStatusContext";
import { useFavorites } from "../hooks/useFavorites";
import { getRecipes } from "../store/thunks/recipeThunks";
import {
  selectRecipes,
  selectRecipesCache,
  selectRecipesRequest,
  selectRecipesRevision,
} from "../store/selectors/recipeSelectors";

import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import RecipeList from "../components/RecipeList";

const CUISINES = [
  "italian",
  "asian",
  "mexican",
  "french",
  "indian",
  "american",
  "mediterranean",
  "thai",
];

const PAGE_SIZE = 9;

export default function RecipesPage() {
  const dispatch = useDispatch();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const { favorites, toggleFavorite } =
    useFavorites();

  const isOnline = useNetworkStatus();

  const search = searchParams.get("search") ?? "";
  const cuisine = searchParams.get("cuisine") ?? "all";
  const difficulty =
    searchParams.get("difficulty") ?? "all";

  const maxTime = Math.max(
    0,
    Number(searchParams.get("maxTime")) || 0
  );

  const sort =
    searchParams.get("sort") ?? "title-asc";

  const page = Math.max(
    1,
    Math.floor(Number(searchParams.get("page")) || 1)
  );

  const [debouncedSearch, setDebouncedSearch] =
    useState(search);

  useEffect(() => {
    const timer = setTimeout(
      () => setDebouncedSearch(search),
      300
    );

    return () => clearTimeout(timer);
  }, [search]);

  const params = useMemo(
    () => ({
      page,
      pageSize: PAGE_SIZE,
      search: debouncedSearch,
      cuisine,
      difficulty,
      maxTime,
      sort,
    }),

    [
      page,
      debouncedSearch,
      cuisine,
      difficulty,
      maxTime,
      sort,
    ]
  );

  const items = useSelector((state) =>
    selectRecipes(state, params)
  );

  const {
    total,
    totalPages,
    page: currentPage,
  } = useSelector((state) =>
    selectRecipesCache(state, params)
  );

  const { status, error } = useSelector((state) =>
    selectRecipesRequest(state, params)
  );

  const revision = useSelector(
    selectRecipesRevision
  );

  useEffect(() => {
    dispatch(getRecipes(params));
  }, [dispatch, params, revision]);

  const isPending =
    status === "idle" ||
    (status === "loading" && items.length === 0);

  const isFetching = status === "loading";
  const isError = status === "failed";

  function updateFilters(patch) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      Object.entries(patch).forEach(
        ([key, value]) => {
          const isEmpty =
            value === undefined ||
            value === null ||
            value === "" ||
            value === "all" ||
            (key === "maxTime" &&
              Number(value) === 0) ||
            (key === "page" &&
              Number(value) === 1);

          if (isEmpty) {
            next.delete(key);
          } else {
            next.set(key, String(value));
          }
        }
      );

      if (!("page" in patch)) {
        next.delete("page");
      }

      return next;
    });
  }

  function resetFilters() {
    setSearchParams({});
  }

  function goToPage(nextPage) {
    updateFilters({ page: nextPage });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function reloadRecipes() {
    dispatch(getRecipes(params));
  }

  return (
    <div className="page">
      {!isOnline && (
        <div className="cached-data-notice">
          📦 Offline mode — showing locally saved recipes
        </div>
      )}

      <div className="page-head">
        <h1>Recipes</h1>

        <p className="muted">
          {isPending
            ? "Loading..."
            : `${total} recipes found`}

          {isFetching &&
            !isPending &&
            " (Updating...)"}
        </p>
      </div>

      <FilterBar
        filters={{
          search,
          cuisine,
          difficulty,
          maxTime,
          sort,
        }}
        onChange={updateFilters}
        onReset={resetFilters}
        cuisines={CUISINES}
      />

      <RecipeList
        items={items}
        loading={isPending}
        error={isError ? error : null}
        pageSize={PAGE_SIZE}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onRetry={reloadRecipes}
        onReset={resetFilters}
      />

      <Pagination
        page={currentPage}
        totalPages={totalPages}
        onChange={goToPage}
      />
    </div>
  );
}
