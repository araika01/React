import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import { store } from "./store/store";

import PWAUpdate from "./components/PWAUpdate";
import { AuthProvider } from "./context/AuthContext";
import { NetworkStatusProvider } from "./context/NetworkStatusContext";

import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <NetworkStatusProvider>
        <AuthProvider>
          <App />
        </AuthProvider>

        <PWAUpdate />
      </NetworkStatusProvider>
    </Provider>
  </StrictMode>
);
