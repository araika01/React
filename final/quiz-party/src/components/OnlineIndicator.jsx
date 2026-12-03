import { Wifi, WifiOff } from "lucide-react";
import { Link } from "react-router-dom";

import useOnlineStatus from "../hooks/useOnlineStatus";

export default function OnlineIndicator() {
  const isOnline = useOnlineStatus();

  return (
    <div
      className={`connection-indicator ${
        isOnline ? "online" : "offline"
      }`}
      role="status"
    >
      {isOnline ? (
        <>
          <Wifi size={15} />
          <span>Online</span>
        </>
      ) : (
        <Link to="/offline">
          <WifiOff size={15} />
          <span>Offline Mode</span>
        </Link>
      )}
    </div>
  );
}