import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import RecipeForm from "../components/RecipeForm";

import {
  createRecipe,
} from "../store/thunks/recipeThunks";

import {
  clearRecipesError,
} from "../store/slices/recipesSlice";

export default function AddRecipePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { mutationStatus, mutationError } = useSelector(
    (state) => state.recipes
  );

  const isPending = mutationStatus === "loading";

  useEffect(() => {
    dispatch(clearRecipesError());
  }, [dispatch]);

  async function handleSubmit(payload) {
    if (isPending) return;

    try {
      const created = await dispatch(
        createRecipe(payload)
      ).unwrap();

      navigate(`/recipes/${created.id}`);
    } catch (err) {
      console.error("Create recipe failed:", err);
    }
  }

  return (
    <section className="page">
      <h1>Add recipe</h1>

      <RecipeForm
        onSubmit={handleSubmit}
        submitting={isPending}
        submitError={mutationError}
      />
    </section>
  );
}
