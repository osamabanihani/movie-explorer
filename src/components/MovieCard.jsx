const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({
  movie,
  isFavorite,
  toggleFavorite,
  onViewMore,
}) {
  return (
    <div className="movie-card">
      <div className="poster-wrapper">
        <span className="movie-rating">
          ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
        </span>

        <button
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={() => toggleFavorite(movie)}
          title="Add to favorites"
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>

        {movie.poster_path ? (
          <img
            src={`${IMAGE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="movie-poster"
          />
        ) : (
          <div className="no-image">No Image</div>
        )}

        <div className="poster-overlay"></div>
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">
          {movie.release_date ? movie.release_date.split("-")[0] : "N/A"}
        </p>

        <div className="card-actions">
          <button className="details-btn" onClick={() => onViewMore(movie.id)}>
            View More
          </button>

          <button
            className={`mini-fav-btn ${isFavorite ? "active" : ""}`}
            onClick={() => toggleFavorite(movie)}
          >
            {isFavorite ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}