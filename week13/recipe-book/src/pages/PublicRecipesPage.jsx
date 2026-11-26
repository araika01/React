import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useNetworkStatus } from "../context/NetworkStatusContext";
import {
  getPublicRecipes,
} from "../store/thunks/publicRecipeThunks";

import {
  selectPublicRecipes,
  selectPublicStatus,
  selectPublicError,
} from "../store/selectors/publicRecipeSelectors";

export default function PublicRecipesPage() {
  const dispatch = useDispatch();
  const isOnline = useNetworkStatus();

  const recipes = useSelector(selectPublicRecipes);
  const status = useSelector(selectPublicStatus);
  const error = useSelector(selectPublicError);

  const loading =
    status === "idle" || status === "loading";

  useEffect(() => {
    dispatch(getPublicRecipes());
  }, [dispatch]);

  function handleRetry() {
    dispatch(getPublicRecipes());
  }

  return (
    <div className="page">
      {!loading &&
        !error &&
        recipes.length > 0 &&
        !isOnline && (
          <p className="cached-notice" role="status">
            📦 Viewing cached data — you're offline
          </p>
        )}

      <h1>Public Recipes</h1>

      {loading && <p>Loading recipes...</p>}

      {error && (
        <div role="alert">
          <p>{error}</p>

          <button
            className="btn btn-primary"
            onClick={handleRetry}
          >
            Retry
          </button>
        </div>
      )}

      {!loading &&
        !error &&
        recipes.length === 0 && (
          <p>No recipes found.</p>
        )}

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <Link
            to={`/public-recipes/${recipe.idMeal}`}
            className="card"
            key={recipe.idMeal}
            style={{
              display: "block",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              style={{
                width: "100%",
                borderRadius: "12px",
              }}
            />

            <h3>{recipe.strMeal}</h3>

            <p>
              {recipe.strArea} · {recipe.strCategory}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
