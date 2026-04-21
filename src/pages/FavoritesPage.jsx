import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";

export default function FavoritesPage({ favorites, toggleFavorite }) {
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <Navbar
        search=""
        setSearch={() => {}}
        handleSearch={(e) => e.preventDefault()}
        favoritesCount={favorites.length}
        loadTrending={() => navigate("/")}
      />

      <header className="hero">
        <h1>YOUR FAVORITES</h1>
        <p>Saved movies ready for your next cinema night.</p>
      </header>

      <main className="content">
        {favorites.length === 0 ? (
          <p className="empty-text">No favorite movies yet.</p>
        ) : (
          <div className="movie-grid">
            {favorites.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavorite={true}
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