import { movieCollections, realMovies } from "../data/mockMovies";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_IMAGE_BASE = "https://image.tmdb.org/t/p/original";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

function hasRemoteAccess() {
  return Boolean(API_KEY || ACCESS_TOKEN);
}

function buildUrl(path, params = {}) {
  const url = new URL(`${API_BASE_URL}${path}`);

  if (API_KEY) {
    url.searchParams.set("api_key", API_KEY);
  }

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}

function buildHeaders() {
  const headers = {
    accept: "application/json"
  };

  if (ACCESS_TOKEN) {
    headers.Authorization = `Bearer ${ACCESS_TOKEN}`;
  }

  return headers;
}

function normalizeMovie(movie) {
  return {
    id: movie.id,
    title: movie.title || movie.name,
    description: movie.overview || "A popular movie currently available in the catalog.",
    year: (movie.release_date || "2026-01-01").slice(0, 4),
    duration: "2h 10m",
    rating: Number(movie.vote_average || 8.2).toFixed(1),
    genre: "Movie",
    trailerUrl: null,
    youtubeId: null,
    posterUrl: movie.poster_path
      ? `${API_IMAGE_BASE}${movie.poster_path}`
      : movie.backdrop_path
        ? `${API_IMAGE_BASE}${movie.backdrop_path}`
        : realMovies[0].posterUrl,
    backdropUrl: movie.backdrop_path
      ? `${API_IMAGE_BASE}${movie.backdrop_path}`
      : movie.poster_path
        ? `${API_IMAGE_BASE}${movie.poster_path}`
        : realMovies[0].backdropUrl
  };
}

async function request(path, params = {}) {
  const response = await fetch(buildUrl(path, params), {
    headers: buildHeaders()
  });

  if (!response.ok) {
    throw new Error("Movie API request failed.");
  }

  return response.json();
}

async function getCollection(path, params, fallbackKey) {
  if (!hasRemoteAccess()) {
    return movieCollections[fallbackKey];
  }

  try {
    const payload = await request(path, params);
    const results = payload.results?.map(normalizeMovie) ?? [];
    return results.length ? results : movieCollections[fallbackKey];
  } catch (error) {
    return movieCollections[fallbackKey];
  }
}

export async function fetchTrendingMovies() {
  return getCollection("/trending/movie/week", {}, "trending");
}

export async function fetchPopularMovies() {
  return getCollection("/movie/popular", { language: "en-US", page: 1 }, "popular");
}

export async function fetchTopRatedMovies() {
  return getCollection("/movie/top_rated", { language: "en-US", page: 1 }, "topRated");
}

export async function searchMovies(query) {
  if (!query) {
    return [];
  }

  if (!hasRemoteAccess()) {
    const normalizedQuery = query.trim().toLowerCase();
    return realMovies.filter((movie) => {
      const haystack = `${movie.title} ${movie.genre} ${movie.description}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }

  try {
    const payload = await request("/search/movie", { query });
    return payload.results?.map(normalizeMovie) ?? [];
  } catch (error) {
    return [];
  }
}

export async function fetchHomeSections() {
  const [trending, popular, topRated] = await Promise.all([
    fetchTrendingMovies(),
    fetchPopularMovies(),
    fetchTopRatedMovies()
  ]);

  return {
    featured: trending[0] || realMovies[0],
    sections: [
      {
        slug: "trending",
        label: "Now Streaming",
        title: "Trending This Week",
        items: trending
      },
      {
        slug: "popular",
        label: "Fan Favorites",
        title: "Popular on MovieWork",
        items: popular
      },
      {
        slug: "top-rated",
        label: "Critics Choice",
        title: "Top Rated Stories",
        items: topRated
      }
    ]
  };
}
