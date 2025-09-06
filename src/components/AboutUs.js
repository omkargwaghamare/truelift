import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      {/* ---- Pratham Hogdo ---- */}
      <div className="about-card">
        <div className="about-left">
          <img
            src="https://truelift.ai/assets/founder-one-Ul__NbYd.jpg" // replace with your image path
            alt="Pratham Hogdo"
            className="about-image"
          />
          <h3>Pratham Hogdo</h3>
          <p className="role">CEO and Co-Founder</p>
          <a href="https://www.linkedin.com/in/pratham/" className="linkedin-btn">LinkedIn</a>
        </div>
        <div className="about-content">
          <p>
            Pratham is a specialist in Incrementality measurement, having led
            Marketing Science teams at <strong>Meta</strong> and{" "}
            <strong>Amazon</strong> for the last 15 years of his 25 year
            corporate career.
          </p>
          <p>
            He has worked with 100s of global advertisers helping them optimize
            millions of dollars in Ad spend by leveraging cutting edge
            measurement tools and techniques.
          </p>
          <p>
            At Amazon, Pratham set up the Marketing Measurement function that
            was responsible for measuring and optimizing Ad spends across
            Ecommerce, Devices and Prime Business in multiple Geos including the
            US, UK, Germany, Japan and India.
          </p>
          <p>
            At Meta, he was <strong>Director and Head of Marketing Science</strong> for 7
            years where he developed and deployed multiple Industry leading Ads
            measurement solutions based on first principle of “Incrementality”
            or “Lift” measurement.
          </p>
          <p>
            Prior to that he built out the Marketing Analytics Practice into a
            multi-million dollar business line from scratch for{" "}
            <strong>Genpact / GE Capital International Services</strong>.
          </p>
          <p>
            Pratham is currently <strong>CEO and Cofounder, TrueLift</strong>.
            He has leveraged his vast experience in advertising measurement
            across Industry verticals and Geographies to build a truly world
            class omnichannel Marketing Measurement platform.
          </p>
        </div>
      </div>

      {/* ---- Rohit Saini ---- */}
      <div className="about-card">
        <div className="about-left">
          <img
            src="https://truelift.ai/assets/founder-two-DPtm1TzN.png" // replace with your image path
            alt="Rohit Saini"
            className="about-image"
          />
          <h3>Rohit Saini</h3>
          <p className="role">COO and Co-Founder</p>
          <a href="https://linkedin.com/in/rohit-saini" className="linkedin-btn">LinkedIn</a>
        </div>
        <div className="about-content">
          <p>
            Rohit holds a <strong>PhD in economics</strong> and has close to 20
            years of experience in <strong>analytics and machine learning
            space</strong>. His specialty is in designing advanced machine
            learning algorithms to solve for business challenges.
          </p>
          <p>
            Before cofounding TrueLift, he spent 12 years at{" "}
            <strong>Amazon and Meta</strong>, building and expanding ad
            measurement systems. At Amazon, he built algorithms and processes
            for measuring and optimizing Ad spends across several international
            markets.
          </p>
          <p>
            At Meta, he led <strong>Marketing measurement</strong> for several
            Industry verticals, developing frameworks to measure and optimise
            different media types. He also built and deployed an optimiser
            framework for improving efficiency of digital ads.
          </p>
          <p>
            At <strong>TrueLift</strong>, Rohit is responsible for{" "}
            <strong>product development, innovation and delivery</strong>. He
            uses his extensive experience in developing ad measurement and
            optimization solutions to build a gold standard marketing
            measurement product to help clients in maximising ROI and making the
            right strategic marketing decisions.
          </p>
          <p>
            Beyond his day job, Rohit is a <strong>robotics and computer vision
            enthusiast</strong>, and spends his free time in building DIY
            projects in these areas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
