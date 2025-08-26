// src/components/FeaturesSection.js
import React from 'react';
import './FeaturesSection.css'; // Add styles

function FeaturesSection() {
  return (
    <section className="section">
      <div className="feature-header">
        <hr className="feature-line" />
        <h2 className="feature-title">
          <span className="highlight">Cutting edge</span> features
        </h2>
        <p className="feature-subtitle">Measure. Learn. Grow.</p>
      </div>
      <div className="cards-container">
        <div className="card">
            <h3 className="card-title"><u>Ground Truth Experiments</u></h3>
            <p className="card-description">Gain insights from experiments that reflect true user behavior.</p>
            <img src="https://truelift.ai/assets/first-card-img-CeeQb1ww.png" alt="Ground Truth Experiments" />
            
        </div>
        <div className="card">
            <h3 className="card-title"><u>Real-Time Incremental Lift</u></h3>
            <p className="card-description">Measure the true impact of your marketing in real-time.</p>
            <img src="https://truelift.ai/assets/second-card-img-CW_1jYqv.png" alt="Real-Time Incremental Lift" />
        </div>
        <div className="card">
            <h3 className="card-title"><u>Omnichannel Measurement</u></h3>
            <p className="card-description">Understand customer journeys across all touchpoints.</p>
            <img src="https://truelift.ai/assets/third-card-img-CwWjhTRO.png" alt="Omnichannel Measurement" />
        </div>
        <div className="card">
            <h3 className="card-title"><u>Privacy-Safe by Design</u></h3>
            <p className="card-description">Built with user privacy in mind, ensuring data protection.</p>
            <img src="https://truelift.ai/assets/fourth-card-img-CjC1E17J.png" alt="Privacy-Safe by Design" />
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
