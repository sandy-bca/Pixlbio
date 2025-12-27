import React, { useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 30;
    const y = (clientY / window.innerHeight - 0.5) * 30;

    heroRef.current.style.setProperty("--x", `${x}px`);
    heroRef.current.style.setProperty("--y", `${y}px`);
  };

  return (
    <>

    <section
      className="hero animate"
      ref={heroRef}
      onMouseMove={handleMouseMove}
    >
      {/* Floating tags */}
      <div className="hero-tags">
        <div className="tag left">
          <span className="dot"></span>
          Cellular insights
        </div>
        <div className="tag right bottom  ">
          <span className="dot"></span>
          Phenomics
        </div>
      </div>

      {/* Right Top */}
      <div className="tag right top">
        <span className="dot"></span>
        Phenomics
      </div>

      {/* Right Center */}
      <div className="tag top">
        <span className="dot"></span>
        Genomics
      </div>

      {/* Right Bottom */}
      <div className="tag right bottom">
        <span className="dot"></span>
        High-content imaging
      </div>


      {/* Main Content */}
      <div className="hero-content">
        <h1>
          <span className="gradient-text">Pixels In.</span>
          <br />
          Predictions Out.
        </h1>

        <p>
          Human iPSC-derived models + AI-driven phenomics — turning cellular
          images into actionable insight for drug discovery and safety
          assessment.
        </p>

        <div className="hero-buttons">
          <button className="btn primary">Book a call</button> 
          <button className="btn secondary">About Us</button>
        </div>
      </div>
    </section>






</>

    








  );
}

