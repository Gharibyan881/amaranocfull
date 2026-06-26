import React from "react";

export default function Sidebar({
  selectedRegions,
  setSelectedRegions,
  priceRange,
  setPriceRange,
  capacity,
  setCapacity,
  guests,
  setGuests,
  bedrooms,
  setBedrooms,
  sortBy,
  setSortBy,
  rating,
  setRating,
  resetFilters,
}) {
  const handleRegionChange = (region) => {
    if (selectedRegions.includes(region)) {
      setSelectedRegions(selectedRegions.filter((r) => r !== region));
    } else {
      setSelectedRegions([...selectedRegions, region]);
    }
  };

  return (
    <aside className="sidebar-filters">
      <h2 className="sidebar-title">Ֆիլտրեր</h2>

      {/* REGIONS */}
      <div className="filter-group">
        <h3>Տարածաշրջան</h3>
        <div className="checkbox-list">
          {["Դիլիջան", "Ծաղկաձոր", "Գառնի", "Աշտարակ", "Երևան", "Սևան"].map(
            (region) => (
              <label key={region}>
                <input
                  type="checkbox"
                  checked={selectedRegions.includes(region)}
                  onChange={() => handleRegionChange(region)}
                />
                {region}
              </label>
            )
          )}
        </div>
      </div>

      {/* PRICE */}
      <div className="filter-group">
        <h3>Արժեք (֏)</h3>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) =>
              setPriceRange({ ...priceRange, min: e.target.value })
            }
          />
          <span>-</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) =>
              setPriceRange({ ...priceRange, max: e.target.value })
            }
          />
        </div>
      </div>

      {/* CAPACITY */}
      <div className="filter-group">
        <h3>Մարդկանց քանակ</h3>
        <div className="quantity-selector">
          <button onClick={() => setCapacity(Math.max(1, capacity - 1))}>
            -
          </button>
          <input type="text" value={capacity} readOnly />
          <button onClick={() => setCapacity(capacity + 1)}>+</button>
        </div>
      </div>

      {/* GUESTS */}
      <div className="filter-group">
        <h3>Հյուրերի քանակ</h3>
        <input
          type="number"
          min="1"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
        />
      </div>

      {/* BEDROOMS */}
      <div className="filter-group">
        <h3>Ննջասենյակներ</h3>
        <input
          type="number"
          min="0"
          value={bedrooms}
          onChange={(e) => setBedrooms(Number(e.target.value))}
        />
      </div>

      {/* SORT */}
      <div className="filter-group">
        <h3>Դասավորում</h3>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">Սովորական</option>
          <option value="price_low">Արժեք (ցածր → բարձր)</option>
          <option value="price_high">Արժեք (բարձր → ցածր)</option>
        </select>
      </div>

      {/* RATING */}
      <div className="filter-group">
        <h3>Վարկանիշ</h3>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          <option value={0}>Բոլորը</option>
          <option value={3}>3+ ⭐</option>
          <option value={4}>4+ ⭐</option>
          <option value={5}>5 ⭐</option>
        </select>
      </div>

      {/* LANGUAGE */}
      <div className="filter-group">
        <h3>Լեզու</h3>
        <select>
          <option value="all">Բոլորը</option>
          <option value="armenian">Հայերեն</option>
          <option value="russian">Русский</option>
          <option value="english">English</option>
        </select>
      </div>

      {/* DATE */}
      <div className="filter-group">
        <h3>Ամսաթիվ</h3>
        <input type="date" />
      </div>

      {/* PARKING */}
      <div className="filter-group">
        <label>
          <input type="checkbox" />
          Միայն Parking ունեցող
        </label>
      </div>

      {/* RESET */}
      <button className="reset-btn" onClick={resetFilters}>
        Վերականգնել ֆիլտրերը
      </button>
    </aside>
  );
}