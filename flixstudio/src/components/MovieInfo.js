import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import movies from "./movies-data-list";

export default function MovieInfo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m._id.toString() === id);

  if (!movie) return <div>Movie not found!</div>;

  const handleWatchNow = () => {
    navigate(`/movies/${movie._id}/watch`);
  };

  return (
    <div className="movie-detail-page">
      {/* Background image with fading gradient */}
      <div
        className="movie-bg-fade"
        style={{
          backgroundImage: `
            url(${movie.imageUrl}),
            linear-gradient(to bottom, rgba(0,0,0,0) 45%, rgba(0,0,0,0.9) 100%)
          `,
          backgroundBlendMode: "overlay",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Info card */}
      <div className="movie-detail-main">
        <img className="movie-detail-poster" src={movie.imageUrl} alt={movie.title} />
        <div className="movie-detail-info">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1>{movie.title}</h1>
            <button className="watch-now-btn" onClick={handleWatchNow}>
              ▶ Watch now
            </button>
          </div>
          <p className="movie-detail-extra">
            <span>{movie.year}</span> &nbsp;|&nbsp;
            <span>{movie.duration}</span> &nbsp;|&nbsp;
            <span>{movie.genre}</span>
          </p>
          <p>{movie.description}</p>
          <p><b>Director:</b> {movie.director}</p>
          <p><b>Cast:</b> {movie.cast}</p>
        </div>
      </div>
    </div>
  );
}
