import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import useAuth from "../hooks/useAuth";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

export default function ProtectedRoute() {
  const { user, loading, authError } = useAuth();

  const location = useLocation();

  if (loading) {
    return <Loading />;
  }

  if (authError) {
    return <ErrorMessage message={authError} />;
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from:
            location.pathname + location.search,
        }}
      />
    );
  }

  return <Outlet />;
}