// src/components/HeroSection.js
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import "./HeroSection.css";

/**
 * Props:
 * - heroVariant: "rotating" | "static"
 * - offlineWords: string[]
 * - ecommerceWords: string[]
 * - offlineInterval: number (ms)
 * - ecommerceInterval: number (ms)
 * - title: string (for static variant)
 * - subtitle: string
 * - buttonText: string
 * - showButton: boolean
 */
function HeroSection({
  heroVariant = "rotating",
  offlineWords = ["Online", "Offline", "Social", "Ecom", "Qcom"],
  ecommerceWords = ["Online", "Offline", "Ecom", "Qcom"],
  offlineInterval = 8000,
  ecommerceInterval = 2000,
  title,
  subtitle = "Confidently measure what truly works — across all channels.",
  buttonText = "Book a Demo",
  showButton = true,
}) {
  const [offlineIndex, setOfflineIndex] = useState(0);
  const [ecomIndex, setEcomIndex] = useState(0);

  // Rotate words only when variant is "rotating"
  useEffect(() => {
    if (heroVariant !== "rotating") return;

    const id = setInterval(() => {
      setOfflineIndex((prev) => (prev + 1) % offlineWords.length);
    }, offlineInterval);

    return () => clearInterval(id);
  }, [heroVariant, offlineWords.length, offlineInterval]);

  useEffect(() => {
    if (heroVariant !== "rotating") return;

    const id = setInterval(() => {
      setEcomIndex((prev) => (prev + 1) % ecommerceWords.length);
    }, ecommerceInterval);

    return () => clearInterval(id);
  }, [heroVariant, ecommerceWords.length, ecommerceInterval]);

  return (
    <motion.section
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="hero-section"
    >
      {heroVariant === "rotating" ? (
        <h1 className="hero-title">
          Marketing impact of{" "}
          <motion.span
            key={`off-${offlineIndex}`}
            className="highlight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {offlineWords[offlineIndex]}
          </motion.span>
          Ads on{" "}
          <motion.span
            key={`ecom-${ecomIndex}`}
            className="highlight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {ecommerceWords[ecomIndex]}
          </motion.span>
          sales unclear?
          <br />
          Shift to<span className="highlight"> Truefit&apos;s</span> Incrementality Standard.
        </h1>
      ) : (
        <h1 className="hero-title">{title}</h1>
      )}

      {subtitle && <h6 className="hero-subtitle">{subtitle}</h6>}

      {showButton && <button className="hero-button">{buttonText}</button>}
    </motion.section>
  );
}

export default HeroSection;
