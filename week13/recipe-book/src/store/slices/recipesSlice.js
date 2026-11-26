import {
  createSlice,
  createEntityAdapter,
  isAnyOf,
} from "@reduxjs/toolkit";

import {
  getRecipes,
  getRecipeDetails,
  getAllRecipes,
  createRecipe,
  editRecipe,
  removeRecipe,
} from "../thunks/recipeThunks";

import { getRecipesCacheKey } from "../cache";

const recipesAdapter = createEntityAdapter();

const initialState = recipesAdapter.getInitialState({
  cache: {},
  requests: {},
  detailRequestIds: {},

  allIds: [],
  allStatus: "idle",
  allError: null,
  allRequestId: null,
  allFetchedAt: null,

  mutationStatus: "idle",
  mutationError: null,

  needsRefresh: false,
  revision: 0,
});

function invalidateLists(state) {
  state.cache = {};
  state.requests = {};
  state.detailRequestIds = {};

  state.allStatus = "idle";
  state.allRequestId = null;
  state.allFetchedAt = null;
  state.allError = null;

  state.needsRefresh = true;
  state.revision += 1;
}

const recipesSlice = createSlice({
  name: "recipes",

  initialState,

  reducers: {
    clearRecipesError(state) {
      state.mutationError = null;
    },

    resetRecipes() {
      return initialState;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(getRecipes.pending, (state, action) => {
        const key = getRecipesCacheKey(action.meta.arg);

        state.requests[key] = {
          status: "loading",
          error: null,
          requestId: action.meta.requestId,
        };
      })

      .addCase(getRecipes.fulfilled, (state, action) => {
        const key = getRecipesCacheKey(action.meta.arg);

        if (
          state.requests[key]?.requestId !==
          action.meta.requestId
        ) {
          return;
        }

        const {
          items,
          total,
          totalPages,
          page,
          pageSize,
        } = action.payload;

        recipesAdapter.upsertMany(state, items);

        state.cache[key] = {
          ids: items.map((recipe) => recipe.id),
          total,
          totalPages,
          page,
          pageSize,
          fetchedAt: action.meta.fetchedAt,
        };

        state.requests[key] = {
          status: "succeeded",
          error: null,
          requestId: null,
        };

        state.needsRefresh = false;

        const keys = Object.keys(state.cache);

        if (keys.length > 30) {
          const oldestKey = keys.sort(
            (a, b) =>
              state.cache[a].fetchedAt -
              state.cache[b].fetchedAt
          )[0];

          delete state.cache[oldestKey];

          if (
            state.requests[oldestKey]?.status !== "loading"
          ) {
            delete state.requests[oldestKey];
          }
        }
      })

      .addCase(getRecipes.rejected, (state, action) => {
        const key = getRecipesCacheKey(action.meta.arg);

        if (
          state.requests[key]?.requestId !==
          action.meta.requestId
        ) {
          return;
        }

        state.requests[key] = {
          status: action.meta.aborted ? "idle" : "failed",

          error: action.meta.aborted
            ? null
            : action.payload ?? action.error.message,

          requestId: null,
        };
      })

      .addCase(
        getRecipeDetails.pending,
        (state, action) => {
          state.detailRequestIds[action.meta.arg] =
            action.meta.requestId;
        }
      )

      .addCase(
        getRecipeDetails.fulfilled,
        (state, action) => {
          const id = action.meta.arg;

          if (
            state.detailRequestIds[id] !==
            action.meta.requestId
          ) {
            return;
          }

          recipesAdapter.upsertOne(state, action.payload);

          delete state.detailRequestIds[id];
        }
      )

      .addCase(
        getRecipeDetails.rejected,
        (state, action) => {
          const id = action.meta.arg;

          if (
            state.detailRequestIds[id] ===
            action.meta.requestId
          ) {
            delete state.detailRequestIds[id];
          }
        }
      )

      .addCase(getAllRecipes.pending, (state, action) => {
        state.allStatus = "loading";
        state.allError = null;
        state.allRequestId = action.meta.requestId;
      })

      .addCase(getAllRecipes.fulfilled, (state, action) => {
        if (
          state.allRequestId !== action.meta.requestId
        ) {
          return;
        }

        recipesAdapter.upsertMany(state, action.payload);

        state.allIds = action.payload.map(
          (recipe) => recipe.id
        );

        state.allStatus = "succeeded";
        state.allFetchedAt = action.meta.fetchedAt;
        state.allRequestId = null;
      })

      .addCase(getAllRecipes.rejected, (state, action) => {
        if (
          state.allRequestId !== action.meta.requestId
        ) {
          return;
        }

        state.allStatus = action.meta.aborted
          ? "idle"
          : "failed";

        state.allError = action.meta.aborted
          ? null
          : action.payload ?? action.error.message;

        state.allRequestId = null;
      })

      .addCase(createRecipe.fulfilled, (state, action) => {
        recipesAdapter.upsertOne(state, action.payload);

        invalidateLists(state);

        state.mutationStatus = "succeeded";
        state.mutationError = null;
      })

      .addCase(editRecipe.fulfilled, (state, action) => {
        recipesAdapter.upsertOne(state, action.payload);

        invalidateLists(state);

        state.mutationStatus = "succeeded";
        state.mutationError = null;
      })

      .addCase(removeRecipe.fulfilled, (state, action) => {
        const id = action.payload.id;

        recipesAdapter.removeOne(state, id);

        state.allIds = state.allIds.filter(
          (recipeId) => recipeId !== id
        );

        invalidateLists(state);

        state.mutationStatus = "succeeded";
        state.mutationError = null;
      })

      .addMatcher(
        isAnyOf(
          createRecipe.pending,
          editRecipe.pending,
          removeRecipe.pending
        ),

        (state) => {
          state.mutationStatus = "loading";
          state.mutationError = null;
        }
      )

      .addMatcher(
        isAnyOf(
          createRecipe.rejected,
          editRecipe.rejected,
          removeRecipe.rejected
        ),

        (state, action) => {
          state.mutationStatus = "failed";

          state.mutationError =
            action.payload ?? action.error.message;
        }
      );
  },
});

export const {
  clearRecipesError,
  resetRecipes,
} = recipesSlice.actions;

export const recipeEntitySelectors =
  recipesAdapter.getSelectors(
    (state) => state.recipes
  );

export default recipesSlice.reducer;
