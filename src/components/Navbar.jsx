import { Link, useLocation } from "react-router-dom";

export default function Navbar({
  search,
  setSearch,
  handleSearch,
  favoritesCount,
  loadTrending,
}) {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          Movie Explorer
        </Link>

        <button className="nav-link-btn" onClick={loadTrending}>
          Trending
        </button>

        <Link to="/favorites" className="favorites-link">
          ❤️ Favorites
          <span className="favorites-count">{favoritesCount}</span>
        </Link>
      </div>

      {location.pathname === "/" && (
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movie..."
            className="search-input"
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      )}
    </nav>
  );
}