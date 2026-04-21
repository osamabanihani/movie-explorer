import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import FavoritesPage from "./pages/FavoritesPage";
import MovieDetails from "./pages/MovieDetails";

export default function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoriteMovies");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoriteMovies", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      if (exists) {
        return prev.filter((item) => item.id !== movie.id);
      }
      return [...prev, movie];
    });
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage favorites={favorites} toggleFavorite={toggleFavorite} />
        }
      />
      <Route
        path="/favorites"
        element={
          <FavoritesPage favorites={favorites} toggleFavorite={toggleFavorite} />
        }
      />
      <Route
        path="/movie/:id"
        element={
          <MovieDetails favorites={favorites} toggleFavorite={toggleFavorite} />
        }
      />
    </Routes>
  );
}