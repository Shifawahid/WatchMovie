import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import heroPattern from "../assets/images/hero-pattern.svg";
import Button from "../components/Button";
import { featuredPublicMovie, movieCollections } from "../data/mockMovies";
import { useAuth } from "../hooks/useAuth";

export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const previewTitles = useMemo(() => movieCollections.trending.slice(0, 3), []);

  return (
    <div className="page page--home">
      <section
        className="hero hero--public"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(15, 15, 15, 0.92) 28%, rgba(15, 15, 15, 0.45) 100%), url(${featuredPublicMovie.backdropUrl})`
        }}
      >
        <img src={heroPattern} alt="" aria-hidden="true" className="hero__pattern" />
        <div className="hero__content">
          <span className="hero__eyebrow">Public Premiere</span>
          <h1>{featuredPublicMovie.title}</h1>
          <p>{featuredPublicMovie.description}</p>
          <div className="hero__meta">
            <span>{featuredPublicMovie.year}</span>
            <span>{featuredPublicMovie.duration}</span>
            <span>{featuredPublicMovie.rating}</span>
          </div>
          <div className="hero__actions">
            <a
              href={`#watch-${featuredPublicMovie.id}`}
              className="button button--primary button--link"
            >
              Watch Trailer
            </a>
            <Button onClick={() => navigate(isAuthenticated ? "/browse" : "/login") }>
              {isAuthenticated ? "Open Dashboard" : "Login for Dashboard"}
            </Button>
          </div>
        </div>
      </section>

      <section className="public-grid">
        <article className="public-panel public-panel--wide" id={`watch-${featuredPublicMovie.id}`}>
          <div className="section-heading">
            <div>
              <span className="section-heading__eyebrow">Playable Without Login</span>
              <h2>Watch {featuredPublicMovie.title} trailer now</h2>
            </div>
          </div>
          <div className="trailer-frame">
            <iframe
              src={`https://www.youtube.com/embed/${featuredPublicMovie.youtubeId}?rel=0&modestbranding=1`}
              title={`${featuredPublicMovie.title} trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </article>

        <article className="public-panel">
          <span className="section-heading__eyebrow">Dashboard Access</span>
          <h2>Browse full movie dashboard after login</h2>
          <p>
            Public page par trailer chal jayega, lekin full movie dashboard, search,
            and rows sirf login ke baad open honge.
          </p>
          <div className="credentials-box">
            <strong>Demo Login</strong>
            <span>Email: demo@moviework.com</span>
            <span>Password: Movie@123</span>
          </div>
          <div className="hero__actions">
            <Button onClick={() => navigate("/login")}>Go to Login</Button>
            {isAuthenticated ? (
              <Link to="/browse" className="button button--secondary button--link">
                Browse Now
              </Link>
            ) : null}
          </div>
        </article>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">Preview Titles</span>
            <h2>Real movies inside the dashboard</h2>
          </div>
        </div>
        <div className="preview-list">
          {previewTitles.map((movie) => (
            <article key={movie.id} className="preview-card">
              <img src={movie.posterUrl} alt={movie.title} />
              <div>
                <h3>{movie.title}</h3>
                <p>{movie.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
