import React from "react";
import "./Header.css"; // Import the specific CSS for the Header

function Header() {
  return (
    <header className="main-header">
      <div className="header-content">
        <h1 className="site-title">FinSource Global</h1>
        <p className="site-tagline">Your Gateway to Financial Excellence.</p>
        <button className="cta-button">Explore Our Solutions</button>
      </div>
    </header>
  );
}

export default Header;
