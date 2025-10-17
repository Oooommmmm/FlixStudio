import React from "react";
import { Link } from "react-router-dom";

const availableGenres = [
  "Action",
  "Adventure",
  "Horror",
];

export default function GenreList() {
  return (
    <div style={{ padding: 24 }}>
      <h2>Choose a Genre</h2>
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {availableGenres.map((genre, idx) => (
          <li key={idx} style={{ marginBottom: 12 }}>
            <Link to={`/genre/${genre}`} style={{ fontSize: "18px", color:"#ff3b3b", textDecoration:"underline" }}>
              {genre}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
