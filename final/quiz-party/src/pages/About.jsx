import { Brain, Heart, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="container page-section">
      <div className="section-heading">
        <span>ABOUT US</span>
        <h1>Meet Quiz Party</h1>
        <p>A little curiosity goes a long way.</p>
      </div>

      <div className="content-card">
        <Brain size={42} color="#9165c5" />

        <h2>Learning made fun</h2>

        <p>
          Quiz Party is a personal quiz-building platform.
          Explore questions, create your own quizzes and
          track your learning progress in one place.
        </p>
      </div>

      <div className="features-grid">
        <article className="feature-card">
          <Sparkles color="#9165c5" />
          <h3>Our Mission</h3>
          <p>Make learning interactive and enjoyable.</p>
        </article>

        <article className="feature-card">
          <Heart color="#9165c5" />
          <h3>Made for Everyone</h3>
          <p>Learn at your own pace and explore your interests.</p>
        </article>
      </div>
    </div>
  );
}