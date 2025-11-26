// src/component/layout/Header.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/images/PNGO-logo.png";
import { FaSearch } from "react-icons/fa";
import '../../App.css';

const Header = () => {
  const [language, setLanguage] = useState('en');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);

    // Retry interval until Google Translate select exists
    const interval = setInterval(() => {
      const select = document.querySelector('select.goog-te-combo');
      if (select) {
        select.value = newLang;
        select.dispatchEvent(new Event('change'));
        clearInterval(interval);
      }
    }, 500);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    // Simple site-wide text search (demo). Replace with your own logic.
    const elements = Array.from(document.querySelectorAll('body *'));
    const results = elements.filter(el =>
      el.textContent && el.textContent.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (results.length) {
      results[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      alert(`Found ${results.length} result(s). Scrolling to first match.`);
    } else {
      alert('No results found');
    }

    setSearchQuery('');
  };

  return (
    <header style={{ backgroundColor: '#000824' }}>
      <nav className="navbar navbar-expand-lg navbar-dark container py-3">
        {/* Left: Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src={logo} alt="PNGO Logo" style={{ height: 50, marginRight: 10 }} />
        </Link>

        {/* Mobile toggler (visible on small screens) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Navbar collapse: center search + language, right links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Center: search + language (use mx-auto to center) */}
          <div className="mx-auto d-flex align-items-center" style={{ gap: 8, maxWidth: 600, width: '100%' }}>
            {/* Search input (grows) */}
            <div className="input-group" style={{ maxWidth: 420, width: '60%' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search"
              />
              <button className="btn btn-outline-light" type="button" onClick={handleSearch} aria-label="Search button">
                <FaSearch />
              </button>
            </div>

            {/* Language toggle button */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="btn btn-outline-light rounded-pill"
              aria-label="Toggle language"
              style={{ minWidth: 48 }}
            >
              switch language
            </button>
          </div>

          {/* Right: navigation links */}
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About Us</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact Us</Link>
            </li>
            <li className="nav-item dropdown">
  <button 
    className="nav-link dropdown-toggle btn btn-link"
    id="loginDropdown"
    data-bs-toggle="dropdown"
    aria-expanded="false"
    style={{ color: 'white', textDecoration: 'none' }}
  >
    Login
  </button>

  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="loginDropdown">
    <li><Link className="dropdown-item" to="/login/data-officer">Data Officer</Link></li>
    <li><Link className="dropdown-item" to="/login/reviewer">Reviewer</Link></li>
    <li><Link className="dropdown-item" to="/login/admin">Admin</Link></li>
  </ul>
</li>

          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
