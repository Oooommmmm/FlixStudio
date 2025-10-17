import React from "react";
import { Link } from "react-router-dom";
import series from "./series-data-list";

export default function SeriesPage({ isAuthenticated, addFavorite, addWishlist }) {
  return (
    <div className="page-container">
      <h2 className="series-headline">All Series</h2>
      <div className="card-grid">
        {series.map((serie) => (
          <Link
            key={serie._id}
            to={`/series/${serie._id}`}
            className="series-card-link"
            style={{ textDecoration: "none" }}
          >
            <div className="series-card">
              <div className="card-poster-wrapper" style={{ position: "relative" }}>
                <img src={serie.imageUrl} alt={serie.title} className="card-poster" />
                
                {/* Icon container on top-left of image */}
                <div 
                  style={{ 
                    position: "absolute", 
                    top: 8, 
                    left: 8, 
                    display: "flex", 
                    flexDirection: "column", 
                    gap: 8 
                  }}
                  onClick={(e) => e.preventDefault()} // prevent navigation when clicking icons
                >
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        alert("Please login first");
                        return;
                      }
                      addFavorite(serie._id);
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
                      addWishlist(serie._id);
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
              <div className="card-title">{serie.title}</div>
              <div className="card-meta">
                <span>{serie.year}</span>
                <span>{serie.duration}</span>
                <span className="card-type">Series</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
