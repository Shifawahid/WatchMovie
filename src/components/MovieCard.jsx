export default function MovieCard({ movie, onSelect }) {
  const handleOpen = () => {
    onSelect?.(movie);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <article
      className="movie-card"
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Open details for ${movie.title}`}
    >
      <div className="movie-card__poster-wrapper">
        <img
          src={movie.posterUrl || movie.backdropUrl}
          alt={movie.title}
          className="movie-card__poster"
          loading="lazy"
        />
        <div className="movie-card__overlay">
          <span className="movie-card__badge">{movie.genre}</span>
          <p>{movie.description}</p>
        </div>
      </div>
      <div className="movie-card__body">
        <div>
          <h3>{movie.title}</h3>
          <p>
            {movie.year} • {movie.duration}
          </p>
        </div>
        <span className="movie-card__rating">{movie.rating}</span>
      </div>
    </article>
  );
}
