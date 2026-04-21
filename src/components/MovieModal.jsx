import { useEffect } from "react";
import Button from "./Button";

export default function MovieModal({ movie, onClose }) {
  useEffect(() => {
    if (!movie) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [movie, onClose]);

  if (!movie) {
    return null;
  }

  return (
    <div className="movie-modal__backdrop" onClick={onClose} role="presentation">
      <section
        className="movie-modal"
        onClick={(event) => event.stopPropagation()}
        aria-modal="true"
        role="dialog"
      >
        <button
          type="button"
          className="movie-modal__close"
          onClick={onClose}
          aria-label="Close movie details"
        >
          ×
        </button>

        <div
          className="movie-modal__hero"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(10, 10, 14, 0.18), rgba(10, 10, 14, 0.94)), url(${movie.backdropUrl || movie.posterUrl})`
          }}
        >
          <span className="movie-card__badge">{movie.genre}</span>
          <h2>{movie.title}</h2>
          <p>{movie.description}</p>
          <div className="hero__meta">
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
            <span>{movie.rating}</span>
          </div>
          <div className="movie-modal__actions">
            {movie.trailerUrl ? (
              <a
                href={movie.trailerUrl}
                target="_blank"
                rel="noreferrer"
                className="button button--primary button--link"
              >
                Watch Trailer
              </a>
            ) : (
              <Button>Play Now</Button>
            )}
            <Button variant="secondary">Add to Watchlist</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
