import { Link } from "react-router-dom";

import {
  WifiOff,
  Wifi,
  CheckCircle,
  CloudOff,
  RefreshCw,
} from "lucide-react";

import useOnlineStatus from "../hooks/useOnlineStatus";

export default function Offline() {
  const isOnline = useOnlineStatus();

  return (
    <div className="container page-section">
      <div className="offline-page">
        <div className="offline-icon">
          {isOnline ? (
            <Wifi size={44} />
          ) : (
            <WifiOff size={44} />
          )}
        </div>

        <h1>
          {isOnline
            ? "You're Back Online"
            : "You're Offline"}
        </h1>

        <p>
          {isOnline
            ? "Your internet connection is available."
            : "No internet connection. You can still explore the question catalog."}
        </p>

        <div className="offline-features">
          <div>
            <CheckCircle size={20} />
            Browse questions
          </div>

          <div>
            <CheckCircle size={20} />
            View question details
          </div>

          <div className="offline-unavailable">
            <CloudOff size={20} />
            Cloud features require internet
          </div>
        </div>

        <div className="offline-actions">
          <Link
            to="/questions"
            className="btn btn-primary"
          >
            Browse Questions
          </Link>

          {isOnline ? (
            <Link
              to="/"
              className="btn btn-secondary"
            >
              Back to Home
            </Link>
          ) : (
            <button
              className="btn btn-secondary"
              onClick={() =>
                window.location.reload()
              }
            >
              <RefreshCw size={17} />
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}