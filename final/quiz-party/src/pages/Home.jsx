import { Link } from "react-router-dom";
import {
  Globe,
  Landmark,
  FlaskConical,
  Clapperboard,
  Lightbulb,
  Monitor,
} from "lucide-react";

const categories = [
  { name: "Geography", icon: Globe },
  { name: "History", icon: Landmark },
  { name: "Science", icon: FlaskConical },
  { name: "Entertainment", icon: Clapperboard },
  { name: "General Knowledge", icon: Lightbulb },
  { name: "Technology", icon: Monitor },
];

export default function Home() {
  return (
    <div className="container">
      <section className="home-intro">
        <h1>Welcome to Quiz Party</h1>

        <p>
          Explore questions, create your own quizzes
          and test your knowledge.
        </p>

        <div className="home-actions">
          <Link to="/questions" className="btn btn-primary">
            Explore Questions
          </Link>

          <Link to="/my-quizzes/new" className="btn btn-secondary">
            Create a Quiz
          </Link>
        </div>
      </section>

      <section className="categories-section">
        <h2>Explore categories</h2>

        <div className="categories-grid">
          {categories.map(({ name, icon: Icon }) => (
            <Link
              key={name}
              to={`/questions?category=${encodeURIComponent(name)}`}
              className="category-card"
            >
              <Icon size={28} />
              <h3>{name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}