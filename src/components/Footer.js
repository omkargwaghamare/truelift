import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Logo */}
        <div className="footer-logo">
          <img
            src="https://truelift.ai/assets/truelift-logo-CcTChomi.png"
            alt="Truelift Logo"
          />
          <span></span>
        </div>

        {/* Footer Columns */}
        <div className="footer-columns">
          <div className="footer-col">
            <h4>Menu</h4>
            <ul>
              <li>Home</li>
              <li>Product</li>
              <li>About Us</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li>Articles</li>
              <li>Videos</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Social</h4>
            <ul>
              <li>LinkedIn</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>2025 Truelift Copyright</p>
      </div>
    </footer>
  );
}

export default Footer;
