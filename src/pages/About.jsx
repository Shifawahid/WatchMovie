import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const featureCards = [
  {
    title: "Reusable UI",
    description:
      "Navbar, buttons, and movie cards are shared across the app so the design stays consistent."
  },
  {
    title: "Custom Hooks",
    description:
      "useAuth and useFetch keep auth state and API fetching logic clean and reusable."
  },
  {
    title: "Context API",
    description:
      "Auth context powers login state for the full app with localStorage persistence."
  }
];

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="page page--about">
      <section className="about-hero">
        <span className="section-heading__eyebrow">About MovieWork</span>
        <h1>Built for a polished movie platform experience</h1>
        <p>
          This starter gives you a Netflix-style UI foundation with reusable
          structure, pages, hooks, services, and assets ready for expansion.
        </p>
        <div className="about-hero__actions">
          <Button onClick={() => navigate("/")}>Explore Home</Button>
          <Button variant="ghost" onClick={() => navigate("/login")}>
            Open Login
          </Button>
        </div>
      </section>

      <section className="about-grid">
        {featureCards.map((card) => (
          <article key={card.title} className="info-card">
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
