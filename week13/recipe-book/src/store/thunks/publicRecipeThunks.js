import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchPublicRecipes,
  fetchPublicRecipeById,
} from "../../services/publicRecipes";

import { isCacheFresh } from "../cache";

export const getPublicRecipes = createAsyncThunk(
  "publicRecipes/getPublicRecipes",

  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const data = await fetchPublicRecipes();

      return fulfillWithValue(data, {
        fetchedAt: Date.now(),
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },

  {
    condition: (_, { getState }) => {
      const state = getState().publicRecipes;

      return (
        state.status !== "loading" &&
        !(
          state.status === "succeeded" &&
          isCacheFresh(state.fetchedAt)
        )
      );
    },
  }
);

export const getPublicRecipeDetails = createAsyncThunk(
  "publicRecipes/getPublicRecipeDetails",

  async (id, { rejectWithValue, fulfillWithValue }) => {
    try {
      const data = await fetchPublicRecipeById(id);

      if (!data) {
        return rejectWithValue("Recipe not found");
      }

      return fulfillWithValue(data, {
        fetchedAt: Date.now(),
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },

  {
    condition: (id, { getState }) => {
      const state = getState().publicRecipes;
      const entry = state.details[id];

      return (
        entry?.status !== "loading" &&
        !(
          entry?.status === "succeeded" &&
          isCacheFresh(entry.fetchedAt)
        )
      );
    },
  }
);
