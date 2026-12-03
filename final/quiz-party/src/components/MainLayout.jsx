import { Outlet } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";
import OfflineBanner from "./OfflineBanner";

export default function MainLayout() {
  return (
    <div className="app-layout">
      <Header />

      <OfflineBanner />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}