// src/components/CallToAction.js
import React from "react";
import "./CallToAction.css";

function CallToAction() {
  return (
    <section className="cta-section">
      <hr className="cta-divider" />
      <h2>
        Start <span className="highlight">measuring</span> what matters.
      </h2>
      <p>Get a demo of Truelift Incrementality platform.</p>
      <button className="cta-button">Book a demo →</button>
    </section>
  );
}

export default CallToAction;
