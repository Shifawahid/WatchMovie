import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import { useAuth } from "../hooks/useAuth";
import { useFetch } from "../hooks/useFetch";
import { fetchHomeSections, searchMovies } from "../services/api";

const emptyHomeData = {
  featured: null,
  sections: []
};

const emptySearchResults = [];

export default function Browse() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchRequest = useCallback(() => searchMovies(searchQuery), [searchQuery]);

  const homeState = useFetch(fetchHomeSections, {
    fallbackData: emptyHomeData
  });

  const searchState = useFetch(searchRequest, {
    immediate: Boolean(searchQuery),
    dependencies: [searchQuery],
    fallbackData: emptySearchResults
  });

  const featuredMovie = useMemo(
    () => homeState.data?.featured,
    [homeState.data?.featured]
  );

  const handleSearch = (event) => {
    event.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  const handleSelectMovie = (movie) => {
    if (movie) {
      setSelectedMovie(movie);
    }
  };

  return (
    <div className="page page--browse">
      <section
        className="hero hero--browse"
        style={{
          backgroundImage: featuredMovie
            ? `linear-gradient(90deg, rgba(15, 15, 15, 0.92) 28%, rgba(15, 15, 15, 0.42) 100%), url(${featuredMovie.backdropUrl})`
            : undefined
        }}
      >
        <div className="hero__content">
          <span className="hero__eyebrow">Welcome Back</span>
          <h1>{featuredMovie?.title || "Movie Dashboard"}</h1>
          <p>
            Hello {user?.name}. Real movie content, search, and the full dashboard are now unlocked.
          </p>
          <div className="hero__meta">
            <span>{featuredMovie?.year || "Live"}</span>
            <span>{featuredMovie?.duration || "Featured"}</span>
            <span>{featuredMovie?.rating || "8.5"}</span>
          </div>
          <div className="hero__actions">
            <Button onClick={() => handleSelectMovie(featuredMovie)}>Open Details</Button>
            <Button variant="secondary" onClick={() => navigate("/about")}>
              About Project
            </Button>
          </div>
        </div>
      </section>

      <section className="discover">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">Movie Search</span>
            <h2>Search the catalog</h2>
          </div>
        </div>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search movie name or genre"
          />
          <Button type="submit" variant="secondary">
            Search
          </Button>
        </form>

        {searchQuery ? (
          <div className="results-block">
            <div className="section-heading">
              <div>
                <span className="section-heading__eyebrow">Search Results</span>
                <h2>Results for "{searchQuery}"</h2>
              </div>
            </div>
            {searchState.loading ? (
              <p className="status-text">Loading results...</p>
            ) : searchState.error ? (
              <p className="status-text">{searchState.error}</p>
            ) : searchState.data?.length ? (
              <div className="movie-row">
                {searchState.data.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} onSelect={handleSelectMovie} />
                ))}
              </div>
            ) : (
              <p className="status-text">No titles matched your search.</p>
            )}
          </div>
        ) : null}
      </section>

      {homeState.loading ? (
        <p className="status-text">Loading dashboard...</p>
      ) : homeState.error ? (
        <p className="status-text">{homeState.error}</p>
      ) : (
        homeState.data?.sections?.map((section) => (
          <section key={section.slug} className="content-section">
            <div className="section-heading">
              <div>
                <span className="section-heading__eyebrow">{section.label}</span>
                <h2>{section.title}</h2>
              </div>
            </div>
            <div className="movie-row">
              {section.items.map((movie) => (
                <MovieCard
                  key={`${section.slug}-${movie.id}`}
                  movie={movie}
                  onSelect={handleSelectMovie}
                />
              ))}
            </div>
          </section>
        ))
      )}

      <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
    </div>
  );
}
