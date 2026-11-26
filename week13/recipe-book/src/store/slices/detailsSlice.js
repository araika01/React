import {
  createSlice,
  isAnyOf,
} from "@reduxjs/toolkit";

import {
  getRecipeDetails,
  createRecipe,
  editRecipe,
  removeRecipe,
} from "../thunks/recipeThunks";

const initialState = {
  requests: {},
};

const detailsSlice = createSlice({
  name: "details",

  initialState,

  reducers: {
    clearDetails() {
      return initialState;
    },

    clearDetailsError(state, action) {
      const entry = state.requests[action.payload];

      if (entry) {
        entry.error = null;
      }
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(
        getRecipeDetails.pending,
        (state, action) => {
          const id = action.meta.arg;

          state.requests[id] = {
            status: "loading",
            error: null,
            fetchedAt: null,
            requestId: action.meta.requestId,
          };
        }
      )

      .addCase(
        getRecipeDetails.fulfilled,
        (state, action) => {
          const id = action.meta.arg;

          if (
            state.requests[id]?.requestId !==
            action.meta.requestId
          ) {
            return;
          }

          state.requests[id] = {
            status: "succeeded",
            error: null,
            fetchedAt: action.meta.fetchedAt,
            requestId: null,
          };
        }
      )

      .addCase(
        getRecipeDetails.rejected,
        (state, action) => {
          const id = action.meta.arg;

          if (
            state.requests[id]?.requestId !==
            action.meta.requestId
          ) {
            return;
          }

          state.requests[id] = {
            status: action.meta.aborted
              ? "idle"
              : "failed",

            error: action.meta.aborted
              ? null
              : action.payload ?? action.error.message,

            fetchedAt: null,
            requestId: null,
          };
        }
      )

      .addMatcher(
        isAnyOf(
          createRecipe.fulfilled,
          editRecipe.fulfilled,
          removeRecipe.fulfilled
        ),

        (state, action) => {
          for (const id of Object.keys(state.requests)) {
            if (
              state.requests[id].status === "loading"
            ) {
              delete state.requests[id];
            }
          }

          if (removeRecipe.fulfilled.match(action)) {
            delete state.requests[action.payload.id];
          } else {
            state.requests[action.payload.id] = {
              status: "succeeded",
              error: null,
              fetchedAt: null,
              requestId: null,
            };
          }
        }
      );
  },
});

export const {
  clearDetails,
  clearDetailsError,
} = detailsSlice.actions;

export default detailsSlice.reducer;
