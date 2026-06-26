import React, { useState } from "react";
import Sidebar from "../Sidebar";
import Card from "../Card";
import FrameHouses from "./FrameHouses";
import Tnakner from "./Tnakner";

export default function Home({ searchTerm = "" }) {
  const [activeCategory, setActiveCategory] = useState("amaranoc");
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [capacity, setCapacity] = useState(1);

  const offers = [
    { id: 1, location: "Դիլիջան", price: 35000, capacity: 8, img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600" },
    { id: 2, location: "Բջնի", price: 45000, capacity: 6, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600" },
    { id: 3, location: "Դիլիջան", price: 75000, capacity: 20, img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600" },
    { id: 4, location: "Ծաղկաձոր", price: 90000, capacity: 20, img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600", rating: 5 },
    { id: 5, location: "Ծաղկաձոր", price: 130000, capacity: 20, img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600" },
    { id: 6, location: "Նոր Հաճն", price: 140000, capacity: 25, img: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600", rating: 5 },
    { id: 7, location: "Էջմիածին", price: 120000, capacity: 40, img: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=600" },
    { id: 8, location: "Գառնի", price: 45000, capacity: 6, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600" },
    { id: 9, location: "Եղվարդ", price: 80000, capacity: 30, img: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?w=600" },
    { id: 10, location: "Ապարան", price: 350000, capacity: 32, img: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=600" },
    { id: 11, location: "Ձորաղբյուր", price: 130000, capacity: 20, img: "https://avatars.mds.yandex.net/i?id=5cfde40356e7ca23d32b5fa0603050f9_l-7085252-images-thumbs&n=13" },
    { id: 12, location: "Աբովյան", price: 70000, capacity: 22, img: "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=600" }
  ];

  const filteredOffers = offers.filter((item) => {
    const matchesSearch = item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion =
      selectedRegions.length === 0 || selectedRegions.includes(item.location);
    const matchesMinPrice =
      priceRange.min === "" || item.price >= Number(priceRange.min);
    const matchesMaxPrice =
      priceRange.max === "" || item.price <= Number(priceRange.max);
    const matchesCapacity = item.capacity >= capacity;

    return (
      matchesSearch &&
      matchesRegion &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesCapacity
    );
  });

  const categories = [
    { id: "amaranoc", label: "🏠 Ամարանոցներ" },
    { id: "frame", label: "🏕 Frame houses" },
    { id: "tnakner", label: "🏡 Տնակներ" },
    { id: "pool", label: "🏊 Լողավազան" },
    { id: "quiet", label: "🔇 Աղմուկից հեռու" },
    { id: "view", label: "🌄 Շքեղ տեսարան" },
    { id: "popular", label: "🔥 Պահանջված" },
    { id: "popular", label: "🌊 Լճի ափին" },
    { id: "popular", label: "🏞 Գետի ափին" },
    { id: "popular", label: "⛺ Տաղավար" },

  ];

  return (
    <div className="main-layout container" style={{ marginTop: "20px" }}>

      <Sidebar
        selectedRegions={selectedRegions}
        setSelectedRegions={setSelectedRegions}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        capacity={capacity}
        setCapacity={setCapacity}
      />

      <main className="content-area">

        {/* CATEGORIES */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
            background: "#fff",
            padding: "12px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            marginBottom: "20px",
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: "10px 18px",
                borderRadius: "999px",
                cursor: "pointer",
                background:
                  activeCategory === cat.id ? "#2563eb" : "#f3f4f6",
                color: activeCategory === cat.id ? "white" : "#111",
                transition: "0.2s",
                fontWeight: 500,
              }}
            >
              {cat.label}
            </div>
          ))}
        </div>

        {/* TITLE */}
        <h2
          style={{
            textAlign: "center",
            fontSize: "22px",
            fontWeight: "700",
            margin: "25px 0",
            color: "#374151",
          }}
        >
          ԹԵԺ ԱՌԱՋԱՐԿՆԵՐ
        </h2>

        {/* CONTENT */}
        {activeCategory === "frame" ? (
          <FrameHouses />
        ) : activeCategory === "tnakner" ? (
          <Tnakner />
        ) : activeCategory === "amaranoc" ? (
          <div className="listings-grid">
            {filteredOffers.length > 0 ? (
              filteredOffers.map((item) => (
                <Card
                  key={item.id}
                  location={item.location}
                  price={item.price}
                  capacity={item.capacity}
                  image={item.img}
                  rating={item.rating}
                />
              ))
            ) : (
              <p style={{ gridColumn: "1/-1", textAlign: "center" }}>
                Համապատասխան հայտարարություն չգտնվեց։
              </p>
            )}
          </div>
        ) : (
          <p style={{ textAlign: "center", padding: "40px", color: "#718096" }}>
            Այս բաժնի հայտարարությունները դեռ դատարկ են։
          </p>
        )}

        <div style={{ textAlign: "center", margin: "30px 0" }}>
          <button
            style={{
              padding: "10px 25px",
              backgroundColor: "#ff7e42",
              color: "#fff",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
            }}
          >
            Ցուցադրել ավելին
          </button>
        </div>

      </main>
    </div>
  );
}