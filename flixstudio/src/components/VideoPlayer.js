import React, { useRef, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import movies from "./movies-data-list";
import series from "./series-data-list";

export default function VideoPlayer() {
  const { id } = useParams();

  const movieItem = movies.find(m => m._id.toString() === id);
  const seriesItem = series.find(s => s._id.toString() === id);

  const [selectedEpisodeIndex, setSelectedEpisodeIndex] = useState(0);
  const videoRef = useRef(null);

  const isSeries = !!seriesItem;
  const item = movieItem || seriesItem;

  // Defensive: make sure episodes array exists for series
  const episodes = isSeries && Array.isArray(item.episodes) ? item.episodes : [];

  useEffect(() => {
    setSelectedEpisodeIndex(0); // reset episode selection on series id change
  }, [id]);

  if (!item) return <div>Item not found!</div>;

  const videoUrl = isSeries && episodes.length > 0
    ? episodes[selectedEpisodeIndex].videoUrl
    : item.videoUrl;

  const skipTime = (seconds) => {
    if (videoRef.current) {
      let newTime = videoRef.current.currentTime + seconds;
      if (newTime < 0) newTime = 0;
      if (newTime > videoRef.current.duration) newTime = videoRef.current.duration;
      videoRef.current.currentTime = newTime;
    }
  };

  return (
    <div style={{ padding: 40, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h2 style={{ color: "#fff" }}>{item.title}</h2>

      {isSeries && episodes.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <label htmlFor="episode-select" style={{ color: "#ddd", marginRight: 8 }}>
            Select Episode:
          </label>
          <select
            id="episode-select"
            value={selectedEpisodeIndex}
            onChange={(e) => setSelectedEpisodeIndex(Number(e.target.value))}
            style={{ padding: "6px 10px", fontSize: 16, borderRadius: 6 }}
          >
            {episodes.map((ep, idx) => (
              <option key={ep.episodeNumber} value={idx}>
                Episode {ep.episodeNumber}: {ep.title}
              </option>
            ))}
          </select>
        </div>
      )}

      <video
        ref={videoRef}
        key={videoUrl} // reset on source change
        src={videoUrl}
        controls
        autoPlay
        style={{
          borderRadius: 14,
          boxShadow: "0 6px 30px rgba(0,0,0,0.4)",
          background: "black",
          width: "100%",
          maxWidth: 900,
          height: "auto",
        }}
      />

      <div style={{ marginTop: 8, display: "flex", gap: 20 }}>
        <button onClick={() => skipTime(-10)}>{`<< 10s`}</button>
        <button onClick={() => skipTime(10)}>{`10s >>`}</button>
      </div>
    </div>
  );
}
