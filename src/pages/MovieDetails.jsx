import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API_KEY = "2cd8032ab5d3df6c71caf7ec3847c1ed";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
const BACKDROP_URL = "https://image.tmdb.org/t/p/original";

function TrailerModal({ videoKey, onClose }) {
  if (!videoKey) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="trailer-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-btn" onClick={onClose}>
          ✕
        </button>

        <div className="trailer-frame-wrapper">
          <iframe
            className="trailer-frame"
            src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
            title="Movie Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default function MovieDetails({ favorites, toggleFavorite }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showTrailer, setShowTrailer] = useState(false);

  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      setError("");

      const [movieRes, videoRes] = await Promise.all([
        fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`),
        fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`),
      ]);

      if (!movieRes.ok || !videoRes.ok) {
        throw new Error("Failed to fetch movie details");
      }

      const movieData = await movieRes.json();
      const videoData = await videoRes.json();

      setMovie(movieData);
      setVideos(videoData.results || []);
    } catch (err) {
      setError("An error occurred while fetching movie details");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovieDetails();
  }, [id]);

  const trailer = useMemo(() => {
    const officialTrailer = videos.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official === true
    );

    if (officialTrailer) return officialTrailer;

    const anyTrailer = videos.find(
      (video) => video.site === "YouTube" && video.type === "Trailer"
    );

    if (anyTrailer) return anyTrailer;

    return videos.find((video) => video.site === "YouTube") || null;
  }, [videos]);

  const isFavorite = useMemo(() => {
    return favorites.some((item) => item.id === Number(id));
  }, [favorites, id]);

  if (loading) {
    return (
      <div className="details-page centered-page">
        <div className="loader"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-page centered-page">
        <p className="error-text">{error}</p>
        <Link to="/" className="back-btn">
          ← Back Home
        </Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="details-page centered-page">
        <p className="empty-text">Movie not found.</p>
        <Link to="/" className="back-btn">
          ← Back Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="details-page">
        <div
          className="details-backdrop"
          style={{
            backgroundImage: movie.backdrop_path
              ? `linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.92)), url(${BACKDROP_URL}${movie.backdrop_path})`
              : "linear-gradient(rgba(0,0,0,0.88), rgba(0,0,0,0.96))",
          }}
        >
          <div className="details-container">
            <div className="details-top-actions">
              <Link to="/" className="back-btn">
                ← Back Home
              </Link>

              <button
                className={`favorite-toggle-btn ${isFavorite ? "active" : ""}`}
                onClick={() => toggleFavorite(movie)}
              >
                {isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
              </button>
            </div>

            <div className="details-card">
              <div className="details-poster-box">
                {movie.poster_path ? (
                  <img
                    src={`${IMAGE_URL}${movie.poster_path}`}
                    alt={movie.title}
                    className="details-poster"
                  />
                ) : (
                  <div className="no-image large-no-image">No Image</div>
                )}
              </div>

              <div className="details-info">
                <h1>{movie.title}</h1>

                <div className="details-meta">
                  <span>⭐ {movie.vote_average?.toFixed(1) || "N/A"}</span>
                  <span>📅 {movie.release_date || "Unknown"}</span>
                  <span>⏱️ {movie.runtime ? `${movie.runtime} min` : "N/A"}</span>
                  <span>
                    🔥 {movie.popularity ? movie.popularity.toFixed(1) : "N/A"}
                  </span>
                </div>

                {movie.genres && movie.genres.length > 0 && (
                  <div className="genres">
                    {movie.genres.map((genre) => (
                      <span key={genre.id} className="genre-badge">
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                <div className="details-buttons">
                  {trailer && (
                    <button
                      className="trailer-btn"
                      onClick={() => setShowTrailer(true)}
                    >
                      ▶ Watch Trailer
                    </button>
                  )}

                  <button
                    className={`secondary-fav-btn ${isFavorite ? "active" : ""}`}
                    onClick={() => toggleFavorite(movie)}
                  >
                    {isFavorite ? "Saved to Favorites" : "Save to Favorites"}
                  </button>
                </div>

                <h3>Overview</h3>
                <p className="overview">
                  {movie.overview || "No overview available."}
                </p>

                <div className="extra-details">
                  <p>
                    <strong>Original Title:</strong> {movie.original_title || "N/A"}
                  </p>
                  <p>
                    <strong>Language:</strong>{" "}
                    {movie.original_language
                      ? movie.original_language.toUpperCase()
                      : "N/A"}
                  </p>
                  <p>
                    <strong>Status:</strong> {movie.status || "N/A"}
                  </p>
                  <p>
                    <strong>Budget:</strong>{" "}
                    {movie.budget ? `$${movie.budget.toLocaleString()}` : "N/A"}
                  </p>
                  <p>
                    <strong>Revenue:</strong>{" "}
                    {movie.revenue ? `$${movie.revenue.toLocaleString()}` : "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showTrailer && trailer?.key && (
        <TrailerModal
          videoKey={trailer.key}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </>
  );
}
