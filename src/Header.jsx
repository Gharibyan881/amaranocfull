import React, { useState } from "react";
import { Link } from "react-router-dom";
import ChatPopup from "./components/ChatPopup";
export default function Header({ searchTerm, setSearchTerm }) {
  const [openChat, setOpenChat] = useState(false);

  return (
    <>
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
            <Link to="/" className="nav-link">
              Գլխավոր
            </Link>

            <Link to="/discounts" className="nav-link">
              Զեղչեր
            </Link>

            <Link to="/services" className="nav-link">
              Ծառայություններ
            </Link>

            <Link to="/about" className="nav-link">
              Մեր մասին
            </Link>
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

          <div className="header-actions">

            <button
              className="chat-btn"
              onClick={() => setOpenChat(!openChat)}
            >
              💬 Chat
            </button>

            <Link to="/favorites" className="fav-btn">
              ❤️
            </Link>

          </div>

        </div>
      </header>

{openChat && (
  <ChatPopup onClose={() => setOpenChat(false)} />
)}
    </>
  );
}