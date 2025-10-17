import React, { useState, useEffect } from "react";
import movies from "./movies-data-list";
import "../styles.css";

export default function UserSection({ token }) {
  const [favorites, setFavorites] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    fetch("http://localhost:5000/api/user/items", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setFavorites(data.favourites || []);
        setWishlist(data.wishlist || []);
      })
      .finally(() => setLoading(false));
  }, [token]);

  function removeFavorite(id) {
    fetch(`http://localhost:5000/api/user/favourite/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }).then(() => {
      setFavorites((fav) => fav.filter((fid) => fid !== id));
    });
  }

  function removeWishlist(id) {
    fetch(`http://localhost:5000/api/user/wishlist/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }).then(() => {
      setWishlist((list) => list.filter((wid) => wid !== id));
    });
  }

  function renderItems(ids, onRemove) {
    return (
      <div className="carousel">
        {ids.map((id) => {
          const item = movies.find((m) => m._id === id);
          if (!item) return null;
          return (
            <div key={id} className="carousel-item">
              <img src={item.imageUrl} alt={item.title} />
              <button onClick={() => onRemove(id)}>Remove</button>
              <p>{item.title}</p>
            </div>
          );
        })}
      </div>
    );
  }

  if (loading) return <p>Loading your favorites and wishlist...</p>;

  return (
    <div className="user-section">
      <h3>Favorites</h3>
      {favorites.length > 0 ? renderItems(favorites, removeFavorite) : <p>No favorites added.</p>}

      <h3>Wishlist</h3>
      {wishlist.length > 0 ? renderItems(wishlist, removeWishlist) : <p>No items in wishlist.</p>}
    </div>
  );
}
