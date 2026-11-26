# Recipe Book — Redux Toolkit

## Project Overview

Recipe Book is a React application for discovering, managing and saving recipes. Users can search, filter, sort, create, edit and delete recipes. The application also supports Firebase Authentication, public recipes and offline mode.

## Technologies

- React
- Vite
- Redux Toolkit
- React Redux
- React Router
- Firebase Authentication
- TheMealDB API
- LocalStorage
- Progressive Web App
- Workbox

## Redux Architecture

The application uses Redux Toolkit for global state management and asynchronous operations.

The Redux store is configured using `configureStore` and connected to React through `Provider`.

### Redux Slices

| Slice | Responsibility |
|---|---|
| recipesSlice | Recipe data, pagination, caching and CRUD operations |
| detailsSlice | Recipe details request states and errors |
| favoritesSlice | Favorite recipe IDs and persistence |
| publicRecipesSlice | Public recipes from TheMealDB API |

### Async Thunks

The application uses eight asynchronous thunks created with `createAsyncThunk`.

- `getRecipes` — loads recipes with filters and pagination
- `getRecipeDetails` — loads a recipe by ID
- `getAllRecipes` — loads data for the dashboard
- `createRecipe` — creates a new recipe
- `editRecipe` — updates an existing recipe
- `removeRecipe` — deletes a recipe
- `getPublicRecipes` — loads public recipes
- `getPublicRecipeDetails` — loads public recipe details

Each asynchronous operation handles pending, fulfilled and rejected states using extraReducers.

### Selectors

Reusable selectors are used to access Redux state. Memoized selectors are implemented with `createSelector`.

Examples:

- `selectRecipes`
- `selectAllRecipes`
- `selectRecipeDetails`
- `selectFavoriteIds`
- `selectCuisines`
- `selectFilteredRecipes`
- `selectDashboardStats`
- `selectPublicRecipes`

Memoized selectors help avoid unnecessary recalculations.

### State Normalization

The application uses `createEntityAdapter` to normalize recipe data.

Each recipe is stored in entities by its unique ID. Lists, dashboard data and cached results reference recipes using IDs instead of storing multiple copies of the same object.

### Caching Strategy

Redux caching uses a five-minute TTL.

Cache keys are generated from search, filters, sorting and pagination parameters.

The condition option in createAsyncThunk prevents unnecessary and duplicate requests.

Request IDs are used to prevent outdated responses from updating the wrong state.

After successful create, update or delete operations, affected caches are invalidated and data is refreshed.

### Local State and Authentication

Temporary UI state, form inputs and editing states remain local using useState.

Firebase Authentication is managed separately through AuthContext.

Search parameters are synchronized with the URL using useSearchParams.

## Main Features

- Recipe list and details
- Search with debounce
- Cuisine, difficulty and cooking time filters
- Sorting and pagination
- Create, edit and delete recipes
- Favorites
- Interactive dashboard
- Public recipes from TheMealDB
- Email and password authentication
- Google authentication
- Protected routes
- Loading, error and empty states
- Retry functionality
- Responsive design

## PWA and Offline Support

The application supports PWA installation and offline functionality.

Service Worker caching strategies:

- Precache for application assets
- Cache First for images
- Network First for public API requests

Previously cached public recipes are available offline. Local recipes and favorites are stored in LocalStorage.

The application also includes an offline indicator, a dedicated offline page and an update notification.

## Project Structure

```text
src/
├── components/
├── context/
├── hooks/
├── pages/
├── services/
├── store/
│   ├── slices/
│   │   ├── recipesSlice.js
│   │   ├── detailsSlice.js
│   │   ├── favoritesSlice.js
│   │   └── publicRecipesSlice.js
│   ├── thunks/
│   │   ├── recipeThunks.js
│   │   └── publicRecipeThunks.js
│   ├── selectors/
│   │   ├── recipeSelectors.js
│   │   └── publicRecipeSelectors.js
│   ├── cache.js
│   └── store.js
├── firebase.js
├── App.jsx
└── main.jsx
```

## Installation

Install dependencies:

```bash
npm install
```

Create a `.env.local` file using `.env.example` and configure Firebase.

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment

The application is deployed using GitHub Pages.

Live application:
https://araika01.github.io/React/recipe-book/

GitHub repository:
https://github.com/araika01/React/tree/main/week13/recipe-book

## Conclusion

The application was refactored from React Query to Redux Toolkit. The new architecture provides centralized state management, normalized data, reusable selectors, asynchronous operations and caching while preserving previous application functionality.