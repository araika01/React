import { configureStore } from "@reduxjs/toolkit";
import publicRecipesReducer from "./slices/publicRecipesSlice";
import recipesReducer from "./slices/recipesSlice";
import detailsReducer from "./slices/detailsSlice";
import favoritesReducer from "./slices/favoritesSlice";

export const store = configureStore({
  reducer: {
    recipes: recipesReducer,
    details: detailsReducer,
    favorites: favoritesReducer,
    publicRecipes: publicRecipesReducer,
  },
});

let previousFavorites = store.getState().favorites.ids;

store.subscribe(() => {
  const currentFavorites = store.getState().favorites.ids;

  if (currentFavorites !== previousFavorites) {
    previousFavorites = currentFavorites;

    try {
      localStorage.setItem(
        "favorites",
        JSON.stringify(currentFavorites)
      );
    } catch (error) {
      console.error("Failed to save favorites", error);
    }
  }
});
