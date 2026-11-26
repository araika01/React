import { createSelector } from "@reduxjs/toolkit";
import { recipeEntitySelectors } from "../slices/recipesSlice";
import { getRecipesCacheKey } from "../cache";

export const selectRecipeEntities =
  recipeEntitySelectors.selectEntities;

export const selectRecipeDetails =
  recipeEntitySelectors.selectById;

export const selectAllRecipeIds = (state) =>
  state.recipes.allIds;

export const selectAllStatus = (state) =>
  state.recipes.allStatus;

export const selectAllError = (state) =>
  state.recipes.allError;

export const selectFavoriteIds = (state) =>
  state.favorites.ids;

export const selectRecipesRevision = (state) =>
  state.recipes.revision;

export const selectMutationStatus = (state) =>
  state.recipes.mutationStatus;

export const selectMutationError = (state) =>
  state.recipes.mutationError;

const EMPTY_CACHE = {
  ids: [],
  total: 0,
  totalPages: 1,
  page: 1,
  pageSize: 9,
};

const EMPTY_REQUEST = {
  status: "idle",
  error: null,
  fetchedAt: null,
};

export const selectRecipesCache = (state, params) =>
  state.recipes.cache[getRecipesCacheKey(params)] ??
  EMPTY_CACHE;

export const selectRecipesRequest = (state, params) =>
  state.recipes.requests[getRecipesCacheKey(params)] ??
  EMPTY_REQUEST;

export const selectDetailsRequest = (state, id) =>
  state.details.requests[id] ?? EMPTY_REQUEST;

export const selectRecipes = createSelector(
  [selectRecipeEntities, selectRecipesCache],

  (entities, cache) =>
    cache.ids
      .map((id) => entities[id])
      .filter(Boolean)
);

export const selectAllRecipes = createSelector(
  [selectRecipeEntities, selectAllRecipeIds],

  (entities, ids) =>
    ids.map((id) => entities[id]).filter(Boolean)
);

export const selectCuisines = createSelector(
  [selectAllRecipes],

  (items) =>
    [...new Set(items.map((recipe) => recipe.cuisine))]
      .sort()
);

export const selectFilteredRecipes = createSelector(
  [
    selectAllRecipes,
    (_, cuisine) => cuisine,
  ],

  (items, cuisine) =>
    cuisine === "all"
      ? items
      : items.filter(
          (recipe) => recipe.cuisine === cuisine
        )
);

const avg = (nums) =>
  nums.length
    ? nums.reduce((a, b) => a + b, 0) / nums.length
    : 0;

function groupBy(items, fn) {
  const result = {};

  items.forEach((item) => {
    const key = fn(item);

    result[key] = (result[key] ?? 0) + 1;
  });

  return result;
}

export const selectDashboardStats = createSelector(
  [selectFilteredRecipes],

  (items) => ({
    total: items.length,

    avgTime: Math.round(
      avg(items.map((recipe) => recipe.cookTime))
    ),

    avgRating: avg(
      items.map((recipe) => recipe.rating)
    ).toFixed(2),

    totalServings: items.reduce(
      (sum, recipe) => sum + recipe.servings,
      0
    ),

    byDifficulty: groupBy(
      items,
      (recipe) => recipe.difficulty
    ),

    byCuisine: groupBy(
      items,
      (recipe) => recipe.cuisine
    ),

    byTime: groupBy(items, (recipe) => {
      if (recipe.cookTime <= 15) return "≤15 min";
      if (recipe.cookTime <= 30) return "16–30 min";
      if (recipe.cookTime <= 60) return "31–60 min";

      return ">60 min";
    }),
  })
);
