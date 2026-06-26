import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ searchTerm, setSearchTerm }) {
  return (
    <header className="main-header">
      <div className="header-container container">
        <div className="logo">
<Link to="/" className="flex items-center">
  <img
    src="https://amaranoc.am/images/logo.svg"
    alt="Amaranoc"
    className="h-10 md:h-12 object-contain"
  />
</Link>
        </div>
        
        <nav className="nav-menu">
          <Link to="/" className="nav-link">Գլխավոր</Link>
          <Link to="/discounts" className="nav-link">Զեղչեր</Link>
          <Link to="/services" className="nav-link">Ծառայություններ</Link>
          <Link to="/about" className="nav-link">Մեր մասին</Link>
        </nav>

        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Որոնում..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fa-solid fa-magnifying-glass search-icon"></i>
        </div>
        <Link to="/favorites">❤️ Սիրվածներ</Link>
      </div>
    </header>
  );
}