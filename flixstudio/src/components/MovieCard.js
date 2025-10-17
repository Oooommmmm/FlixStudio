import React from "react";

function MovieCard({ item, isAuthenticated, addFavorite, addWishlist }) {
  const handleAddFavorite = () => {
    if (!isAuthenticated) {
      alert("Please login first");
      return;
    }
    addFavorite(item._id);
  };

  const handleAddWishlist = () => {
    if (!isAuthenticated) {
      alert("Please login first");
      return;
    }
    addWishlist(item._id);
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 12, borderRadius: 8, width: 280, marginBottom: 12 }}>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <button onClick={handleAddFavorite} style={{ marginRight: 8 }}>
        Add to Favorite
      </button>
      <button onClick={handleAddWishlist}>Add to Wishlist</button>
    </div>
  );
}

export default MovieCard;
