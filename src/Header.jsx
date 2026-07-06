import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header({ searchTerm, setSearchTerm }) {
  const navigate = useNavigate();

  return (
    <header className="main-header">
      <div className="header-container container">

        {/* LOGO */}
        <div className="logo">
          <Link to="/" className="flex items-center">
            <img
              src="https://amaranoc.am/images/logo.svg"
              alt="Amaranoc"
              style={{ width: "180px", cursor: "pointer" }}
            />
          </Link>
        </div>

        {/* NAVIGATION */}
        <nav className="nav-menu">
          <Link to="/" className="nav-link">Գլխավոր</Link>
          <Link to="/discounts" className="nav-link">Զեղչեր</Link>
          <Link to="/services" className="nav-link">Ծառայություններ</Link>
          <Link to="/about" className="nav-link">Մեր մասին</Link>
        </nav>

        {/* SEARCH */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Որոնում..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fa-solid fa-magnifying-glass search-icon"></i>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="header-actions">

          {/* CHAT BUTTON 💬 */}
          <button
            className="chat-btn"
            onClick={() => navigate("/chat")}
          >
            💬 Chat
          </button>

          {/* FAVORITES */}
          <Link to="/favorites" className="fav-btn">
            ❤️
          </Link>

        </div>

      </div>
    </header>
  );
}