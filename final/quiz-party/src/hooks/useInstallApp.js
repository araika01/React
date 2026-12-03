import {
  useState,
  useEffect,
} from "react";

export default function useInstallApp() {
  const [installPrompt, setInstallPrompt] =
    useState(null);

  const [installed, setInstalled] = useState(
    () =>
      window.matchMedia(
        "(display-mode: standalone)"
      ).matches ||
      navigator.standalone === true
  );

  useEffect(() => {
    function handlePrompt(event) {
      event.preventDefault();
      setInstallPrompt(event);
    }

    function handleInstalled() {
      setInstalled(true);
      setInstallPrompt(null);
    }

    window.addEventListener(
      "beforeinstallprompt",
      handlePrompt
    );

    window.addEventListener(
      "appinstalled",
      handleInstalled
    );

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handlePrompt
      );

      window.removeEventListener(
        "appinstalled",
        handleInstalled
      );
    };
  }, []);

  async function installApp() {
    if (!installPrompt) return;

    await installPrompt.prompt();

    const result =
      await installPrompt.userChoice;

    setInstallPrompt(null);

    if (result.outcome === "accepted") {
      setInstalled(true);
    }
  }

  return {
    canInstall: Boolean(installPrompt),
    installed,
    installApp,
  };
}