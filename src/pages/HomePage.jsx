import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";

const API_KEY = "2cd8032ab5d3df6c71caf7ec3847c1ed";
const BASE_URL = "https://api.themoviedb.org/3";

export default function HomePage({ favorites, toggleFavorite }) {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchMovies = async (url) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await res.json();
      setMovies(data.results || []);
    } catch (err) {
      setError("An error occurred while fetching movies");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadTrending = () => {
    fetchMovies(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
  };

  useEffect(() => {
    loadTrending();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) {
      loadTrending();
      return;
    }

    fetchMovies(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        search
      )}`
    );
  };

  const favoriteIds = useMemo(() => favorites.map((item) => item.id), [favorites]);

  return (
    <div className="app-shell">
      <Navbar
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
        favoritesCount={favorites.length}
        loadTrending={loadTrending}
      />

      <header className="hero">
        <h1>CINEMA NIGHT</h1>
        <p>
          Step into a world of posters, stories, trailers, and unforgettable
          movies.
        </p>
      </header>

      <main className="content">
        {loading && (
          <div className="center-box">
            <div className="loader"></div>
          </div>
        )}

        {!loading && error && <p className="error-text">{error}</p>}

        {!loading && !error && movies.length === 0 && (
          <p className="empty-text">No movies found.</p>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavorite={favoriteIds.includes(movie.id)}
                toggleFavorite={toggleFavorite}
                onViewMore={(id) => navigate(`/movie/${id}`)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
