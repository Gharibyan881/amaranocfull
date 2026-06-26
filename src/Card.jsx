import React, { useState, useEffect } from "react";

export default function Card({
  id,
  location,
  price,
  capacity,
  image,
  rating,
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  // ստուգում ենք արդեն saved ա թե չէ
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = saved.some((item) => item.id === id);
    setIsFavorite(exists);
  }, [id]);

  // toggle favorite
  const toggleFavorite = () => {
    let saved = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      saved = saved.filter((item) => item.id !== id);
    } else {
      saved.push({ id, location, price, capacity, image, rating });
    }

    localStorage.setItem("favorites", JSON.stringify(saved));
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="listing-card">
      
      {/* IMAGE */}
      <div className="card-image" style={{ position: "relative" }}>
        <img src={image} alt={location} />

        {/* ❤️ HEART BUTTON */}
        <button
          onClick={toggleFavorite}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            backgroundColor: "white",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
          }}
        >
          <span style={{ fontSize: "18px", color: isFavorite ? "red" : "#999" }}>
            ♥
          </span>
        </button>
      </div>

      {/* INFO */}
      <div className="card-info">
        <div className="card-meta">
          <span className="location">
            <i className="fa-solid fa-location-dot"></i> {location}
          </span>

          <span className="capacity">
            <i className="fa-solid fa-users"></i> {capacity} անձ
          </span>

          {rating && (
            <span className="rating-badge">
              <i className="fa-solid fa-star"></i> {rating}
            </span>
          )}
        </div>

        <div className="card-footer">
          <span className="price">{Number(price).toLocaleString()} ֏</span>
        </div>
      </div>
    </div>
  );
}