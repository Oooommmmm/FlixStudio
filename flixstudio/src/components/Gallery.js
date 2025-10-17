import React from "react";

export default function Gallery({ sculpture, isActive, onToggle }) {
  return (
    <div className={`gallery-card ${isActive ? "expanded" : ""}`}>
      <div className="image-container">
        <img src={sculpture.url} alt={sculpture.alt} />
        <h2>{sculpture.name}</h2>
        <button onClick={onToggle}>
          {isActive ? "Hide Info" : "Info"}
        </button>
      </div>

      {isActive && (
        <div className="info-panel">
          <h3>By {sculpture.artist}</h3>
          <p>{sculpture.description}</p>
        </div>
      )}
    </div>
  );
}
