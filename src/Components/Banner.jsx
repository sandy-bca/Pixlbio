import React, { useRef } from "react";
import "./Banner.css";



export default function Banner({ children }) {
  const bannerRef = useRef(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    const moveX = (clientX / innerWidth - 0.5) * 30;
    const moveY = (clientY / innerHeight - 0.5) * 30;

    const labelX = (clientX / innerWidth - 0.5) * 15;
    const labelY = (clientY / innerHeight - 0.5) * 15;

    bannerRef.current.style.setProperty("--x", `${moveX}px`);
    bannerRef.current.style.setProperty("--y", `${moveY}px`);
    bannerRef.current.style.setProperty("--lx", `${labelX}px`);
    bannerRef.current.style.setProperty("--ly", `${labelY}px`);
  };

  return (
    <div
      className="banner_video"
      ref={bannerRef}
      onMouseMove={handleMouseMove}
    >
      <div className="label_sec">
        <label>1</label>
        <label>2</label>
        <label>3</label>
        <label>4</label>
      </div>

      <div className="section-home-hero-bg"></div>
      <div className="hero-video-filter-overlay-screen"></div>
      <div className="hero-video-filter-color"></div>
      <div className="hero-video-filter-grad"></div>
      <div className="banner-overlay">
        {children}
      </div>



    </div>
  );
}

