import { useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  toggleFavorite as toggleFavoriteAction,
} from "../store/slices/favoritesSlice";

import {
  selectFavoriteIds,
} from "../store/selectors/recipeSelectors";

export function useFavorites() {
  const dispatch = useDispatch();

  const ids = useSelector(selectFavoriteIds);

  const favorites = useMemo(
    () => new Set(ids),
    [ids]
  );

  const toggleFavorite = useCallback(
    (id) => {
      dispatch(toggleFavoriteAction(id));
    },
    [dispatch]
  );

  return {
    favorites,
    toggleFavorite,
  };
}