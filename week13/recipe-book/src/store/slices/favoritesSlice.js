import { createSlice } from "@reduxjs/toolkit";
import { removeRecipe } from "../thunks/recipeThunks";

function loadFavorites() {
  try {
    const raw = localStorage.getItem("favorites");
    const parsed = raw ? JSON.parse(raw) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const initialState = {
  ids: loadFavorites(),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,

  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload;

      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((item) => item !== id);
      } else {
        state.ids.push(id);
      }
    },

    removeFavorite(state, action) {
      state.ids = state.ids.filter(
        (id) => id !== action.payload
      );
    },

    clearFavorites(state) {
      state.ids = [];
    },
  },

  extraReducers: (builder) => {
    builder.addCase(removeRecipe.fulfilled, (state, action) => {
      state.ids = state.ids.filter(
        (id) => id !== action.payload.id
      );
    });
  },
});

export const {
  toggleFavorite,
  removeFavorite,
  clearFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;
