import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import StateMessage from "../components/StateMessage";

import {
  getAllRecipes,
} from "../store/thunks/recipeThunks";

import {
  selectAllStatus,
  selectAllError,
  selectCuisines,
  selectDashboardStats,
} from "../store/selectors/recipeSelectors";

export default function DashboardPage() {
  const dispatch = useDispatch();

  const [cuisine, setCuisine] = useState("all");

  const status = useSelector(selectAllStatus);
  const error = useSelector(selectAllError);

  const cuisines = useSelector(selectCuisines);

  const {
    total,
    avgTime,
    avgRating,
    totalServings,
    byDifficulty,
    byCuisine,
    byTime,
  } = useSelector((state) =>
    selectDashboardStats(state, cuisine)
  );

  useEffect(() => {
    dispatch(getAllRecipes());
  }, [dispatch]);

  useEffect(() => {
    if (status === "idle") {
      dispatch(getAllRecipes());
    }
  }, [dispatch, status]);

  function reloadDashboard() {
    dispatch(getAllRecipes());
  }

  const loading =
    status === "idle" ||
    status === "loading";

  const isError = status === "failed";

  if (loading) {
    return (
      <div className="page">
        <h1>Dashboard</h1>

        <p className="muted">
          Loading statistics…
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="page">
        <h1>Dashboard</h1>

        <StateMessage
          title="Failed to load dashboard"
          message={error}
        />

        <button
          type="button"
          className="btn"
          onClick={reloadDashboard}
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Dashboard</h1>

        <label className="field inline">
          <span>Cuisine</span>

          <select
            className="input"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
          >
            <option value="all">All</option>

            {cuisines.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="stats">
        <StatCard
          label="Recipes"
          value={total}
        />

        <StatCard
          label="Avg. cook time"
          value={`${avgTime} min`}
        />

        <StatCard
          label="Avg. rating"
          value={`★ ${avgRating}`}
        />

        <StatCard
          label="Total servings"
          value={totalServings}
        />
      </div>

      <div className="breakdowns">
        <Breakdown
          title="By difficulty"
          data={byDifficulty}
        />

        <Breakdown
          title="By cuisine"
          data={byCuisine}
        />

        <Breakdown
          title="By cook time"
          data={byTime}
        />
      </div>

      <p className="links">
        <Link to="/recipes">
          See all recipes →
        </Link>
      </p>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-value">
        {value}
      </div>

      <div className="stat-label">
        {label}
      </div>
    </div>
  );
}

function Breakdown({ title, data }) {
  const entries = Object.entries(data).sort(
    (a, b) => b[1] - a[1]
  );

  const max = Math.max(
    ...entries.map(([, n]) => n),
    1
  );

  return (
    <div className="breakdown">
      <h3>{title}</h3>

      {entries.length === 0 && (
        <p className="muted">No data</p>
      )}

      {entries.map(([label, count]) => (
        <div className="bar" key={label}>
          <span className="bar-label">
            {label}
          </span>

          <div className="bar-track">
            <div
              className="bar-fill"
              style={{
                width: `${(count / max) * 100}%`,
              }}
            />
          </div>

          <span className="bar-count">
            {count}
          </span>
        </div>
      ))}
    </div>
  );
}
