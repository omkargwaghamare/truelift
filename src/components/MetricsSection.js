// src/components/MetricsSection.js
import React from 'react';
import './MetricsSection.css'; // Add styles for charts

function MetricsSection() {
  return (
    <section className="metrics-section">
      <h2 className="metrics-title">
        Real time <span className="highlight">incrementality</span> metrics
      </h2>
      <div className="metrics-dashboard">
        <img
          src="https://truelift.ai/assets/hero-banner-C4_U6PWo.png"
          alt="Metrics Dashboard"
        />
      </div>
    </section>
  );
}

export default MetricsSection;

