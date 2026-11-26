import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchRecipes,
  fetchRecipeById,
  fetchAllRecipes,
  addRecipe,
  updateRecipe,
  deleteRecipe,
} from "../../services/api";

import {
  isCacheFresh,
  getRecipesCacheKey,
} from "../cache";

async function withRetry(request) {
  try {
    return await request();
  } catch (error) {
    if (
      error.message ===
      "Failed to load data. Please try again."
    ) {
      return await request();
    }

    throw error;
  }
}

export const getRecipes = createAsyncThunk(
  "recipes/getRecipes",

  async (params, { rejectWithValue, fulfillWithValue }) => {
    try {
      const data = await withRetry(
        () => fetchRecipes(params)
      );

      return fulfillWithValue(data, {
        fetchedAt: Date.now(),
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },

  {
    condition: (params, { getState }) => {
      const state = getState().recipes;
      const key = getRecipesCacheKey(params);
      const cached = state.cache[key];

      if (state.requests[key]?.status === "loading") {
        return false;
      }

      if (cached && isCacheFresh(cached.fetchedAt)) {
        return false;
      }

      return true;
    },
  }
);

export const getRecipeDetails = createAsyncThunk(
  "details/getRecipeDetails",

  async (id, { rejectWithValue, fulfillWithValue }) => {
    try {
      const data = await withRetry(
        () => fetchRecipeById(id)
      );

      return fulfillWithValue(data, {
        fetchedAt: Date.now(),
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },

  {
    condition: (id, { getState }) => {
      const state = getState();
      const entry = state.details.requests[id];

      if (entry?.status === "loading") {
        return false;
      }

      if (
        entry?.status === "succeeded" &&
        state.recipes.entities[id] &&
        isCacheFresh(entry.fetchedAt)
      ) {
        return false;
      }

      return true;
    },
  }
);

export const getAllRecipes = createAsyncThunk(
  "recipes/getAllRecipes",

  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const data = await withRetry(
        () => fetchAllRecipes()
      );

      return fulfillWithValue(data, {
        fetchedAt: Date.now(),
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },

  {
    condition: (_, { getState }) => {
      const state = getState().recipes;

      if (state.allStatus === "loading") {
        return false;
      }

      return !(
        state.allStatus === "succeeded" &&
        isCacheFresh(state.allFetchedAt)
      );
    },
  }
);

export const createRecipe = createAsyncThunk(
  "recipes/createRecipe",

  async (data, { rejectWithValue }) => {
    try {
      return await addRecipe(data);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const editRecipe = createAsyncThunk(
  "recipes/editRecipe",

  async ({ id, updates }, { rejectWithValue }) => {
    try {
      return await updateRecipe(id, updates);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeRecipe = createAsyncThunk(
  "recipes/removeRecipe",

  async (id, { rejectWithValue }) => {
    try {
      return await deleteRecipe(id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
