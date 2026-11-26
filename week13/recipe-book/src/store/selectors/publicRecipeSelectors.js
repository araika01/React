import { createSelector } from "@reduxjs/toolkit";

export const selectPublicEntities = (state) =>
  state.publicRecipes.entities;

export const selectPublicListIds = (state) =>
  state.publicRecipes.listIds;

export const selectPublicStatus = (state) =>
  state.publicRecipes.status;

export const selectPublicError = (state) =>
  state.publicRecipes.error;

export const selectPublicRecipes = createSelector(
  [selectPublicEntities, selectPublicListIds],

  (entities, ids) =>
    ids.map((id) => entities[id]).filter(Boolean)
);

export const selectPublicRecipeById = (state, id) =>
  state.publicRecipes.entities[id] ?? null;

const EMPTY_DETAILS = {
  status: "idle",
  error: null,
  fetchedAt: null,
};

export const selectPublicDetailsState = (state, id) =>
  state.publicRecipes.details[id] ?? EMPTY_DETAILS;
