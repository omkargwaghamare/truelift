import React from "react";
import "./Header.css"; // import styles

function Header() {
  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img
          src="https://truelift.ai/assets/truelift-logo-CcTChomi.png"
          alt="Truelift Logo"
        />
        <span></span>
      </div>

      {/* Navigation */}
      <nav className="nav">
        <ul>
          <li className="active">Home</li>
          <li>Product</li>
          <li>About Us</li>
          <li>Resources</li>
        </ul>
      </nav>

      {/* Button */}
      <div className="header-btn">
        <button>Book a demo →</button>
      </div>
    </header>
  );
}

export default Header;
