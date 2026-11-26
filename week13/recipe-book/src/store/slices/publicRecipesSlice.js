import {
  createSlice,
  createEntityAdapter,
} from "@reduxjs/toolkit";

import {
  getPublicRecipes,
  getPublicRecipeDetails,
} from "../thunks/publicRecipeThunks";

const publicRecipesAdapter = createEntityAdapter({
  selectId: (recipe) => recipe.idMeal,
});

const initialState = publicRecipesAdapter.getInitialState({
  listIds: [],
  status: "idle",
  error: null,
  fetchedAt: null,
  details: {},
});

const publicRecipesSlice = createSlice({
  name: "publicRecipes",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getPublicRecipes.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(getPublicRecipes.fulfilled, (state, action) => {
        publicRecipesAdapter.upsertMany(
          state,
          action.payload
        );

        state.listIds = action.payload.map(
          (recipe) => recipe.idMeal
        );

        state.status = "succeeded";
        state.fetchedAt = action.meta.fetchedAt;
      })

      .addCase(getPublicRecipes.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload ?? action.error.message;
      })

      .addCase(
        getPublicRecipeDetails.pending,
        (state, action) => {
          const id = action.meta.arg;

          state.details[id] = {
            status: "loading",
            error: null,
            fetchedAt: null,
            requestId: action.meta.requestId,
          };
        }
      )

      .addCase(
        getPublicRecipeDetails.fulfilled,
        (state, action) => {
          const id = action.meta.arg;

          if (
            state.details[id]?.requestId !==
            action.meta.requestId
          ) {
            return;
          }

          publicRecipesAdapter.upsertOne(
            state,
            action.payload
          );

          state.details[id] = {
            status: "succeeded",
            error: null,
            fetchedAt: action.meta.fetchedAt,
            requestId: null,
          };
        }
      )

      .addCase(
        getPublicRecipeDetails.rejected,
        (state, action) => {
          const id = action.meta.arg;

          if (
            state.details[id]?.requestId !==
            action.meta.requestId
          ) {
            return;
          }

          state.details[id] = {
            status: "failed",
            error: action.payload ?? action.error.message,
            fetchedAt: null,
            requestId: null,
          };
        }
      );
  },
});

export default publicRecipesSlice.reducer;
