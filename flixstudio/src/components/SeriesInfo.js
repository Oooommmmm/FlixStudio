import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import series from "./series-data-list";

export default function SeriesInfo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = series.find(s => s && s._id && s._id.toString() === id);

  if (!item) return <div>Series not found!</div>;

  const handleWatchNow = () => {
    navigate(`/series/${item._id}/watch`);
  };

  return (
    <div className="series-detail-page">
      <div
        className="series-bg-fade"
        style={{
          backgroundImage: `
            url(${item.imageUrl}),
            linear-gradient(to bottom, rgba(0,0,0,0) 45%, rgba(0,0,0,0.9) 100%)
          `,
          backgroundBlendMode: "overlay",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="series-detail-main">
        <img className="series-detail-poster" src={item.imageUrl} alt={item.title} />
        <div className="series-detail-info">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1>{item.title}</h1>
            <button className="watch-now-btn" onClick={handleWatchNow}>
              ▶ Watch now
            </button>
          </div>
          <p className="series-detail-extra">
            <span>{item.year}</span> &nbsp;|&nbsp;
            <span>{item.duration}</span> &nbsp;|&nbsp;
            <span>{item.genre}</span>
          </p>
          <p>{item.description}</p>
          <p><b>Director:</b> {item.director}</p>
          <p><b>Cast:</b> {item.cast}</p>
        </div>
      </div>
    </div>
  );
}
