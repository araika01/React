import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useNetworkStatus } from "../context/NetworkStatusContext";
import { getPublicRecipeDetails } from "../store/thunks/publicRecipeThunks";       
import {
  selectPublicRecipeById,
  selectPublicDetailsState,
} from "../store/selectors/publicRecipeSelectors";

export default function PublicRecipeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isOnline = useNetworkStatus();

  const recipe = useSelector((state) =>
    selectPublicRecipeById(state, id)
  );

  const { status, error } = useSelector((state) =>
    selectPublicDetailsState(state, id)
  );

  const loading =
    status === "idle" || status === "loading";

  useEffect(() => {
    dispatch(getPublicRecipeDetails(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (
      status !== "failed" ||
      error === "Recipe not found"
    ) {
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    async function checkConnection() {
      const timeout = setTimeout(
        () => controller.abort(),
        3000
      );

      try {
        await fetch(
          "https://www.gstatic.com/generate_204",
          {
            mode: "no-cors",
            cache: "no-store",
            signal: controller.signal,
          }
        );
      } catch {
        if (!cancelled) {
          navigate("/offline", {
            replace: true,
            state: {
              returnTo: `/public-recipes/${id}`,
            },
          });
        }
      } finally {
        clearTimeout(timeout);
      }
    }

    checkConnection();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [status, error, id, navigate]);

  function handleRetry() {
    dispatch(getPublicRecipeDetails(id));
  }

  return (
    <div className="page">
      <Link to="/public-recipes">
        ← Back to Public Recipes
      </Link>

      {loading && <p>Loading recipe...</p>}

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

      {!loading && !error && recipe && (
        <>
          {!isOnline && (
            <p className="cached-notice" role="status">
              📦 Viewing cached data — you're offline
            </p>
          )}

          <h1>{recipe.strMeal}</h1>

          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            style={{
              width: "100%",
              maxWidth: "450px",
              borderRadius: "12px",
            }}
          />

          <p>
            {recipe.strArea} · {recipe.strCategory}
          </p>

          <h2>Instructions</h2>

          <p style={{ whiteSpace: "pre-line" }}>
            {recipe.strInstructions}
          </p>
        </>
      )}
    </div>
  );
}
