import React, { useEffect, useRef, useState } from "react";
import "./Products.css";
import FaqSection from "./FaqSection";

// First set of questions & images
const questionsSet1 = [
  {
    q: "Select Test and Control regions",
    a: "Use “Design Experiment” module to ensure Test Power.",
  },
  {
    q: "Run your Experiment",
    a: "Change or stop adspend in select Geos as per design.",
  },
  {
    q: "View Incremental lift",
    a: "Upload sales data for instant Lift results.",
  },
  {
    q: "Omnichannel Measurement",
    a: "Obtain Lift results across all offline and online channels.",
  },
];

const imagesSet1 = [
  "https://truelift.ai/assets/india-map-VOMLuQ7p.png",
  "https://truelift.ai/assets/control-exposed-DWxrLkF-.png",
  "https://truelift.ai/assets/geolift-graph-BSxqqDv2.png",
  "https://truelift.ai/assets/omni-channel-B6t2tKOa.png",
];

// Second set of questions & images
const questionsSet2 = [
  {
    q: "Extract data for model development",
    a: "Automated APIs extract historical adspend and sales data.",
  },
  {
    q: "Build custom Mix Model",
    a: "Fully automated modules allow model build in hours.",
  },
  {
    q: "Obtain ROI results by channel",
    a: "Obtain Sales Lift and ROI by each sales channel.",
  },
  {
    q: "What results can you expect?",
    a: "Use the “Optimizer” module to plan scenarios.",
  },
];

const imagesSet2 = [
  "https://truelift.ai/assets/extract-data-ZIK24Fqt.png",
  "https://truelift.ai/assets/mix-model-CxNTDw9U.png",
  "https://truelift.ai/assets/show-roi-CSMMvMqO.png",
  "https://truelift.ai/assets/show-roi-CSMMvMqO.png",
];

// Component for one split block
function SplitBlock({ questions, images }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const elements = refs.current.slice(0, questions.length);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;

        const mostVisible = visible.reduce((a, b) =>
          a.intersectionRatio > b.intersectionRatio ? a : b
        );
        const idx = Number(mostVisible.target.dataset.index);
        if (!Number.isNaN(idx)) setActiveIndex(idx);
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: [0.4, 0.6, 0.9],
      }
    );

    elements.forEach((el) => el && observer.observe(el));
    return () => elements.forEach((el) => el && observer.unobserve(el));
  }, [questions.length]);

  return (
    <div className="products-split">
      {/* LEFT side questions */}
      <div className="products-left">
        {questions.map((item, i) => (
          <section
            key={i}
            className={`question-block ${activeIndex === i ? "active" : ""}`}
            data-index={i}
            ref={(el) => (refs.current[i] = el)}
          >
            <div className="question">
              <span className="question-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="question-text">{item.q}</span>
            </div>

            {/* Answer only for active question */}
            {activeIndex === i && (
              <p className="answer-text">{item.a}</p>
            )}
          </section>
        ))}
      </div>

      {/* RIGHT side images */}
      <div className="products-right">
        <div className="image-stage">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Illustration ${i + 1}`}
              className={`product-image ${activeIndex === i ? "visible" : ""}`}
              draggable="false"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <SplitBlock questions={questionsSet1} images={imagesSet1} />

      {/* Add your custom text or component here */}
      <div className="interstitial-text-block" style={{ textAlign: "center", maxWidth: 600 }}>
        <h2 className="interstitial-heading">
          Always on <span style={{ color: "blue" }}> Mix Model</span>
        </h2>
        <p className="interstitial-paragraph">
          Use machine learning to model media contributions over time, with real time results.
        </p>
      </div>

      <SplitBlock questions={questionsSet2} images={imagesSet2} />
      <FaqSection />
    </div>
  );
}