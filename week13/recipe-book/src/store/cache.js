export const CACHE_TTL = 5 * 60 * 1000;

export function isCacheFresh(timestamp) {
  return (
    typeof timestamp === "number" &&
    Date.now() - timestamp < CACHE_TTL
  );
}

export function getRecipesCacheKey(params = {}) {
  return JSON.stringify({
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 9,
    search: params.search ?? "",
    cuisine: params.cuisine ?? "all",
    difficulty: params.difficulty ?? "all",
    maxTime: params.maxTime ?? 0,
    sort: params.sort ?? "title-asc",
  });
}