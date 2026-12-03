import { Link } from "react-router-dom";
import PWAControls from "./PWAControls";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>© {currentYear} Quiz Party</p>

          <PWAControls />

          <Link to="/about">About</Link>
        </div>
      </div>
    </footer>
  );
}