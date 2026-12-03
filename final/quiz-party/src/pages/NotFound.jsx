import { Link } from "react-router-dom";
import { CircleHelp } from "lucide-react";

export default function NotFound() {
  return (
    <div className="empty-page">
      <CircleHelp size={70} color="#9165c5" />

      <h1>404</h1>
      <h2>Oops! Page not found.</h2>
      <p>The page you are looking for does not exist.</p>

      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}