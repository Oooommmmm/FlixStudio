import React from "react";
import { Link } from "react-router-dom";
import movies from "./movies-data-list";

export default function MoviesPage({ isAuthenticated, addFavorite, addWishlist }) {
  return (
    <div className="page-container">
      <h2 className="movie-headline">All Movies</h2>
      <div className="card-grid">
        {movies.map((movie) => (
          <Link
            key={movie._id}
            to={`/movies/${movie._id}`}
            className="movie-card-link"
            style={{ textDecoration: "none" }}
          >
            <div className="movie-card">
              <div className="card-poster-wrapper" style={{ position: "relative" }}>
                <img src={movie.imageUrl} alt={movie.title} className="card-poster" />
                <span className={`card-badge ${movie.badge === "HD" ? "hd" : "cam"}`}>{movie.badge}</span>

                {/* Icon container over image top-left */}
                <div 
                  style={{ 
                    position: "absolute", 
                    top: 8, 
                    left: 8, 
                    display: "flex", 
                    flexDirection: "column", 
                    gap: 8 
                  }}
                  onClick={(e) => e.preventDefault()} // Prevent link click when clicking icons
                >
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        alert("Please login first");
                        return;
                      }
                      addFavorite(movie._id);
                    }}
                    title="Add to Favorite"
                    aria-label="Add to Favorite"
                    className="icon-btn"
                    style={{
                      cursor: "pointer",
                      fontSize: 18,
                      border: "none",
                      background: "rgba(255,255,255,0.8)",
                      borderRadius: "50%",
                      padding: 6,
                    }}
                  >
                    ❤️
                  </button>

                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        alert("Please login first");
                        return;
                      }
                      addWishlist(movie._id);
                    }}
                    title="Add to Wishlist"
                    aria-label="Add to Wishlist"
                    className="icon-btn"
                    style={{
                      cursor: "pointer",
                      fontSize: 18,
                      border: "none",
                      background: "rgba(255,255,255,0.8)",
                      borderRadius: "50%",
                      padding: 6,
                    }}
                  >
                    📋
                  </button>
                </div>
              </div>
              <div className="card-title">{movie.title}</div>
              <div className="card-meta">
                <span>{movie.year}</span>
                <span>{movie.duration}</span>
                <span className="card-type">Movie</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
