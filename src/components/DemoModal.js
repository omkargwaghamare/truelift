// DemoModal.js
import React, { useEffect } from "react";
import "./Products.css"; // We will add the modal styles here

// A small SVG component for the checkmarks
const CheckmarkIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ marginRight: "10px" }}
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
      fill="#28a745"
    />
  </svg>
);

function DemoModal({ isOpen, onClose }) {
  // Effect to handle closing the modal with the 'Escape' key
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  // Don't render the modal if it's not open
  if (!isOpen) {
    return null;
  }

  return (
    // The semi-transparent backdrop
    <div className="modal-backdrop" onClick={onClose}>
      {/* The modal content itself, stopPropagation prevents closing when clicking inside */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* An explicit close button */}
        <button className="modal-close-btn" onClick={onClose}>
          &times;
        </button>

        {/* Left Column */}
        <div className="modal-left">
          <img
            src="https://global-uploads.webflow.com/6433b54655c36c321418849b/6433b74e650422c548a800e3_truelift%20logo.svg"
            alt="Truelift Logo"
            className="modal-logo"
          />
          <p className="modal-description">
            Stop guessing and start measuring. Our platform provides a clear,
            unified view of your advertising performance across Google,
            Facebook, E-commerce, and Q-commerce platforms.
          </p>
          <ul className="modal-features">
            <li>
              <CheckmarkIcon />
              Measure true uplift with advanced GeoLift analysis.
            </li>
            <li>
              <CheckmarkIcon />
              Understand the big picture with Marketing Mix Modeling (MMM).
            </li>
            <li>
              <CheckmarkIcon />
              Get actionable insights to optimize your ad spend.
            </li>
          </ul>
        </div>

        {/* Right Column */}
        <div className="modal-right">
          <h3>Book a Demo</h3>
          <form className="modal-form">
            <input type="text" placeholder="First name" required />
            <input type="text" placeholder="Last name" required />
            <input type="text" placeholder="Company name" required />
            <input type="email" placeholder="Business email" required />
            <button type="submit" className="modal-submit-btn">
              Book My Demo
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default DemoModal;