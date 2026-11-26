import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectRecipeDetails,
  selectDetailsRequest,
  selectMutationStatus,
  selectMutationError,
  selectRecipesRevision,
} from "../store/selectors/recipeSelectors";
import StateMessage from "../components/StateMessage";
import RecipeForm from "../components/RecipeForm";

import {
  getRecipeDetails,
  editRecipe,
  removeRecipe,
} from "../store/thunks/recipeThunks";

import {
  clearRecipesError,
} from "../store/slices/recipesSlice";

export default function RecipeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(false);
  const [mutationType, setMutationType] = useState(null);

  const recipe = useSelector((state) =>
    selectRecipeDetails(state, id)
  );

  const { status, error } = useSelector((state) =>
    selectDetailsRequest(state, id)
  );

  const mutationStatus = useSelector(
    selectMutationStatus
  );

  const mutationError = useSelector(
    selectMutationError
  );

  const revision = useSelector(
    selectRecipesRevision
  );

  useEffect(() => {
    setEditing(false);
    setMutationType(null);

    dispatch(clearRecipesError());
  }, [dispatch, id]);

  useEffect(() => {
    dispatch(getRecipeDetails(id));
  }, [dispatch, id, revision]);

  const isPending =
    status === "idle" ||
    status === "loading";

  const isError = status === "failed";

  const isUpdating =
    mutationStatus === "loading" &&
    mutationType === "update";

  const isDeleting =
    mutationStatus === "loading" &&
    mutationType === "delete";

  function startEditing() {
    dispatch(clearRecipesError());
    setMutationType("update");
    setEditing(true);
  }

  function cancelEditing() {
    dispatch(clearRecipesError());
    setMutationType(null);
    setEditing(false);
  }

  function reloadRecipe() {
    dispatch(getRecipeDetails(id));
  }

  async function handleUpdate(payload) {
    setMutationType("update");

    try {
      await dispatch(
        editRecipe({
          id,
          updates: payload,
        })
      ).unwrap();

      setEditing(false);
      setMutationType(null);
    } catch (err) {
      console.error("Update failed:", err);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmed) return;

    dispatch(clearRecipesError());
    setMutationType("delete");

    try {
      await dispatch(removeRecipe(id)).unwrap();

      navigate("/recipes", { replace: true });
    } catch (err) {
      console.error("Delete failed:", err);
    }
  }

  if (isPending) {
    return (
      <div className="page details">
        <div className="details-actions">
          <Link className="btn btn-ghost" to="/recipes">
            ← All recipes
          </Link>
        </div>

        <p className="muted">Loading recipe...</p>
      </div>
    );
  }

  if (isError) {
    const isMissing = error === "Recipe not found";

    return (
      <div className="page details">
        <div className="details-actions">
          <Link className="btn btn-ghost" to="/recipes">
            ← All recipes
          </Link>
        </div>

        <StateMessage
          title={
            isMissing
              ? "Recipe not found"
              : "Something went wrong"
          }
          message={
            isMissing
              ? `We couldn't find a recipe with id "${id}".`
              : error
          }
        />

        {!isMissing && (
          <button
            type="button"
            className="btn"
            onClick={reloadRecipe}
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  if (!recipe) return null;

  return (
    <div className="page details">

      <div className="details-actions">
        <Link className="btn btn-ghost" to="/recipes">
          ← All recipes
        </Link>

        {recipe.isUserAdded && (
          <>
            <button
              type="button"
              className="btn"
              onClick={startEditing}
              disabled={
                editing || isUpdating || isDeleting
              }
            >
              Edit
            </button>

            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
              disabled={
                editing || isUpdating || isDeleting
              }
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </>
        )}
      </div>

      {editing && (
        <div className="edit-section">
          <h2>Edit recipe</h2>

          <RecipeForm
            key={recipe.id}
            initialData={recipe}
            mode="edit"
            onSubmit={handleUpdate}
            submitting={isUpdating}
            submitError={
              mutationType === "update"
                ? mutationError
                : null
            }
          />

          <button
            type="button"
            className="btn btn-ghost"
            style={{ marginTop: "12px" }}
            onClick={cancelEditing}
            disabled={isUpdating}
          >
            Cancel
          </button>
        </div>
      )}

      {mutationType === "delete" &&
        mutationStatus === "failed" && (
          <p className="error" role="alert">
            {mutationError}
          </p>
        )}

      <div className="details-grid">
        <img
          className="details-img"
          src={recipe.imageUrl}
          alt={recipe.title}
        />

        <div>
          <h1>{recipe.title}</h1>

          <ul className="details-meta">
            <li>
              <span>Cuisine: </span>
              <strong>{recipe.cuisine}</strong>
            </li>

            <li>
              <span>Difficulty: </span>
              <strong>{recipe.difficulty}</strong>
            </li>

            <li>
              <span>Cook time: </span>
              <strong>{recipe.cookTime} min</strong>
            </li>

            <li>
              <span>Servings: </span>
              <strong>{recipe.servings}</strong>
            </li>

            <li>
              <span>Rating: </span>
              <strong>★ {recipe.rating}</strong>
            </li>

            <li>
              <span>Ingredients: </span>
              <strong>{recipe.ingredients.length}</strong>
            </li>

            <li>
              <span>Steps: </span>
              <strong>{recipe.steps.length}</strong>
            </li>

            <li>
              <span>Source: </span>
              <strong>
                {recipe.isUserAdded ? "User" : "Seed"}
              </strong>
            </li>
          </ul>

          <h2>Ingredients</h2>

          <ul className="ingredients">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>
                {ing.name}
                {ing.amount ? ` — ${ing.amount}` : ""}
              </li>
            ))}
          </ul>

          <h2>Steps</h2>

          <ol className="steps">
            {recipe.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
