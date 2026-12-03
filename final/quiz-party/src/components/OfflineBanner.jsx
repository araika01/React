import { WifiOff } from "lucide-react";
import { Link } from "react-router-dom";

import useOnlineStatus from "../hooks/useOnlineStatus";

export default function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      className="offline-banner"
      role="status"
    >
      <WifiOff size={17} />

      <span>
        You're offline. Some features are unavailable.
      </span>

      <Link to="/offline">
        Learn more
      </Link>
    </div>
  );
}