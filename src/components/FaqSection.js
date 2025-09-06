import React, { useState } from "react"; // 1. Import useState
import "./Products.css";

// 2. Add answers to your data
const faqData = [
  {
    q: "What is Truelift?",
    a: "Truelift is a platform that helps measure the incremental lift of marketing campaigns, providing clear insights into ROI.",
  },
  {
    q: "How does Truelift work?",
    a: "It uses geo-based experimentation and marketing mix modeling to isolate the true impact of your advertising efforts.",
  },
  {
    q: "Is Truelift suitable for small businesses?",
    a: "Yes, Truelift is designed to be scalable and can provide valuable insights for businesses of all sizes.",
  },
  {
    q: "What kind of data do I need?",
    a: "You'll typically need historical sales data and ad spend data across your various marketing channels.",
  },
  {
    q: "Can I measure offline impact?",
    a: "Absolutely. Truelift's methodology is built to measure both online and offline conversions, giving you a complete omnichannel view.",
  },
  {
    q: "What makes Truelift different?",
    a: "Truelift combines the speed of an automated platform with the scientific rigor of causal inference to deliver trustworthy, real-time results.",
  },
];


function FaqSection() {
  // 3. Add state to keep track of the currently open question
  const [openIndex, setOpenIndex] = useState(null);

  // 4. Create a function to handle clicks, toggling the state
  const handleToggle = (index) => {
    // If the clicked question is already open, close it. Otherwise, open it.
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-section">
      <div className="faq-header">
        <h2>
          Frequently Asked <span className="faq-highlight">Questions</span>
        </h2>
        <p>If you have any other questions, please email us.</p>
      </div>

      <div className="faq-list">
        {faqData.map((item, index) => (
          <div key={index} className="faq-item-wrapper">
            {/* 5. Add the onClick handler to the question */}
            <div
              className={`faq-item ${openIndex === index ? "open" : ""}`}
              onClick={() => handleToggle(index)}
            >
              {/* 6. Change the icon based on whether the item is open */}
              <span className="faq-plus">
                {openIndex === index ? "–" : "+"}
              </span>
              <span className="faq-question">{item.q}</span>
            </div>

            {/* 7. Conditionally render the answer with a wrapper for smooth animation */}
            <div
              className={`faq-answer-wrapper ${
                openIndex === index ? "open" : ""
              }`}
            >
              <p className="faq-answer">{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FaqSection;