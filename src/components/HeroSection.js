// src/components/HeroSection.js
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import "./HeroSection.css";

function HeroSection() {
  // Words to rotate
  const offlineWords = ["Online","Offline", "Social","Ecom","Qcom"];
  const ecommerceWords = ["Online", "Offline", "Ecom","Qcom"];

  const [offlineIndex, setOfflineIndex] = useState(0);
  const [ecomIndex, setEcomIndex] = useState(0);

  // Rotate both offline & ecommerce words every 2s
  useEffect(() => {
    const interval = setInterval(() => {
    //   setOfflineIndex((prev) => (prev + 1) % offlineWords.length);
      setEcomIndex((prev) => (prev + 1) % ecommerceWords.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [ecommerceWords.length]);
  useEffect(() => {
    const interval = setInterval(() => {
      setOfflineIndex((prev) => (prev + 1) % offlineWords.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [offlineWords.length]);
  return (
    <motion.section
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="hero-section"
    >
      <h1 className="hero-title">
        Marketing impact of{" "}
        <motion.span
          key={offlineIndex} // ensures re-render when word changes
          className="highlight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {offlineWords[offlineIndex]}
        </motion.span>
        Ads on{" "}
        <motion.span
          key={ecomIndex}
          className="highlight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {ecommerceWords[ecomIndex]}
        </motion.span>
        sales unclear?
        <br />
        Shift to
        <span className="highlight"> Truefit's</span>
         Incrementality Standard.
      </h1>
      <h6 className="hero-subtitle">
        Confidently measure what truly works — across all channels.
      </h6>
      <button className="hero-button">Book a Demo</button>
    </motion.section>
  );
}

export default HeroSection;
