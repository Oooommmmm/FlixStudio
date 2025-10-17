// src/SeriesGallery.js
import React from "react";

export default function SeriesGallery({ series, isActive, onToggle }) {
  return (
    <div className={`gallery-card ${isActive ? "expanded" : ""}`}>
      <div className="image-container">
        <img src={series.url} alt={series.alt} />
        <h2>{series.name}</h2>
        <button onClick={onToggle}>
          {isActive ? "Hide Info" : "Info"}
        </button>
      </div>
      {isActive && (
        <div className="info-panel">
          <h3>Creator: {series.creator}</h3>
          <p>{series.description}</p>
        </div>
      )}
    </div>
  );
}
    