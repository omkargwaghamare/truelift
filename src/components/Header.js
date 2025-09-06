import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img
          src="https://truelift.ai/assets/truelift-logo-CcTChomi.png"
          alt="Truelift Logo"
        />
      </div>

      {/* Navigation */}
      <nav className="nav">
        <ul>
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products">Product</NavLink>
          </li>
          <li>
            <NavLink to="/about">About Us</NavLink>
          </li>
          <li>
            <NavLink to="/resources">Resources</NavLink>
          </li>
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
