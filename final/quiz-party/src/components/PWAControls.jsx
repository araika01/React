import OnlineIndicator from "./OnlineIndicator";
import InstallButton from "./InstallButton";

export default function PWAControls() {
  return (
    <div className="pwa-controls">
      <OnlineIndicator />
      <InstallButton />
    </div>
  );
}