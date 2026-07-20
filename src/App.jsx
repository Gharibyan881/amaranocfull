import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import VideoCall from "./VideoCall";
import Header from "./Header";
import Footer from "./Footer";

import Home from "./pages/Home";
import Discounts from "./pages/Discounts";
import Services from "./pages/Services";
import About from "./pages/About";
import Loxavazan from "./pages/Loxavazan";
import Favorites from "./pages/Favorites";
import Chat from "./pages/Chat";
import ChatPopup from "./components/ChatPopup";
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
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <Routes>
        <Route path="/" element={<Home searchTerm={searchTerm} />} />
        <Route path="/discounts" element={<Discounts searchTerm={searchTerm} />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/video-call" element={<VideoCall />} />

        <Route path="/chat" element={<Chat />} />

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

          <ChatPopup />

      <Footer />
    </Router>
  );
}      