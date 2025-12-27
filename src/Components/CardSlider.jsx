import React, { useRef } from "react";
import "./CardSlider.css";

// Example images/icons - normally these would be imported or passed as props
// Using placeholders or simple text for now as per the "premium" design requirement
// detailed data structure
import cellModelIcon from "../Assests/cell_model.png";
import microscopeIcon from "../Assests/microscope_cell.png";
import laptopIcon from "../Assests/laptop_analysis.png";
import rocketIcon from "../Assests/rocket_prediction.png";

const cards = [
  {
    id: 1,
    title: "Model",
    step: "Step 1",
    description:
      "Every cell holds a story. We use iPSC-derived models to recreate them in vitro—any donor, any disease—turning human biology into a living dataset for discovery.",
    icon: cellModelIcon,
    color: "#ff00ff",
  },
  {
    id: 2,
    title: "Screening",
    step: "Step 2",
    description:
      "High-content cell painting and automated imaging capture millions of cellular pixels across experimental conditions.",
    icon: microscopeIcon,
    color: "#ff00ff",
  },
  {
    id: 3,
    title: "Analyze",
    step: "Step 3",
    description:
      "AI-driven phenomics converts pixel patterns into quantitative signatures: disease phenotypes, drug responses, toxicity signals.",
    icon: laptopIcon,
    color: "#ff00ff",
  },
  {
    id: 4,
    title: "Predict",
    step: "Step 4",
    description:
      "Generate biomarkers and therapeutic candidates with unprecedented speed and accuracy.",
    icon: rocketIcon,
    color: "#ff00ff",
  },
];

export default function CardSlider() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  return (
    <div className="card-slider-container">
      <div className="card-slider-track" ref={sliderRef}>
        {cards.map((card) => (
          <div key={card.id} className="card-slide">
            <div className="card-content">
              <div className="card-icon-wrapper">
                <img src={card.icon} alt={card.title} className="card-icon-img" />
              </div>
              <div className="card-text">
                <h4 className="card-step-title">
                  <span className="step-label">{card.step} — </span>
                  <span className="step-name">{card.title}</span>
                </h4>
                <p className="card-description">{card.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="slider-nav-buttons">
        <button className="nav-btn prev-btn" onClick={scrollLeft} aria-label="Scroll Left">
          &#8249;
        </button>
        <button className="nav-btn next-btn" onClick={scrollRight} aria-label="Scroll Right">
          &#8250;
        </button>
      </div>
    </div>
  );
}
