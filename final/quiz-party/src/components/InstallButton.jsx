import { Download } from "lucide-react";

import useInstallApp from "../hooks/useInstallApp";

export default function InstallButton() {
  const {
    canInstall,
    installed,
    installApp,
  } = useInstallApp();

  if (!canInstall || installed) {
    return null;
  }

  return (
    <button
      type="button"
      className="install-button"
      onClick={installApp}
    >
      <Download size={16} />
      Install App
    </button>
  );
}