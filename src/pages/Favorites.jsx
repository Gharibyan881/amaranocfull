import React, { useEffect, useState } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>❤️ Սիրվածներ</h2>

      {favorites.length === 0 ? (
        <p>Դեռ ոչինչ չես ավելացրել</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
        
        </div>
      )}
    </div>
  );
}