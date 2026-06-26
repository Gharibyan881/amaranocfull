import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Chat from "./components/Chat";
import VideoCall from "./VideoCall";

import Header from "./Header";
import Footer from "./Footer";

import Home from "./pages/Home";
import Discounts from "./pages/Discounts";
import Services from "./pages/Services";
import About from "./pages/About";
import Loxavazan from "./pages/Loxavazan";
import Favorites from "./pages/Favorites";

import "./style.css";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);

  const allOffers = [
    { id: 1, location: "Ապարան", price: 350000, capacity: 32, img: "...", hasPool: true },
    { id: 2, location: "Գառնի", price: 45000, capacity: 6, img: "...", hasPool: false },
  ];

  return (
    <Router>
      <div className="app-wrapper">

        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <Routes>
          <Route path="/" element={<Home searchTerm={searchTerm} />} />
          <Route path="/discounts" element={<Discounts searchTerm={searchTerm} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/video-call" element={<VideoCall />} />

          <Route
            path="/loxavazan"
            element={
              <Loxavazan
                offers={allOffers}
                favorites={favorites}
                setFavorites={setFavorites}
              />
            }
          />

          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                setFavorites={setFavorites}
              />
            }
          />
        </Routes>

        <Footer />

        {/* FLOATING BUTTONS */}
        <div className="sticky-contact-widget">

          <button className="widget-btn">
            <i className="fa-solid fa-phone"></i>
          </button>

          <button className="widget-btn">
            <i className="fa-regular fa-envelope"></i>
          </button>

          {/* ❤️ FIXED FAVORITES BUTTON (NO useNavigate) */}
          <button
            className="widget-btn"
            onClick={() => window.location.href = "/favorites"}
          >
            <i className="fa-solid fa-heart"></i>
          </button>

        </div>

        <Chat />

      </div>
    </Router>
  );
}