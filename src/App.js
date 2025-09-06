// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import MetricsSection from "./components/MetricsSection";
import FeaturesSection from "./components/FeaturesSection";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import Products from "./components/Products";
import AboutUs from "./components/AboutUs";
import Resources from "./components/Resources";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <HeroSection
                heroVariant="rotating"
                // you can tweak words/intervals here if you want:
                // offlineWords={["Online","Offline","Social","Ecom","Qcom"]}
                // ecommerceWords={["Online","Offline","Ecom","Qcom"]}
                // offlineInterval={8000}
                // ecommerceInterval={2000}
                subtitle="Confidently measure what truly works — across all channels."
                buttonText="Book a Demo"
              />
              <MetricsSection />
              <FeaturesSection />
              
            </>
          }
        />

        {/* Products */}
        <Route
          path="/products"
          element={
            <>
              <HeroSection
                heroVariant="static"
                title={ <> <span> Geo based synthetic </span> <span style={{ color: "blue" }}> Lift Test</span> </> }
                subtitle="Run real-world experiments with control and test geos to isolate true marketing impact."
                buttonText="Explore Products"
              />
              <Products />
            </>
          }
        />

        {/* About */}
        <Route
          path="/about"
          element={
            <>
              <HeroSection
                heroVariant="static"
                title={<span style={{ color: "blue" }}> About Us</span>}
                subtitle="Our mission, our team, and how we work."
                buttonText="Contact us"
              />
              <AboutUs />
            </>
          }
        />

        {/* Resources */}
          <Route
            path="/resources"
            element={
              <>
                <HeroSection
            heroVariant="static"
            title={ <> <span> Explore </span> <span style={{ color: "blue" }}> Resources</span> </> }
            subtitle="Guides, insights, and case studies."
                // Hide the button on resources if you want:
                showButton={false}
              />
              <Resources />
            </>
          }
        />
      </Routes>

      <CallToAction />
      <Footer />

    </Router>
  );
}

export default App;
