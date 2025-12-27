import { useEffect, useRef } from "react";
import "./ScrollTextSection.css";
import CardSlider from "./CardSlider";

export default function ScrollTextSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // scroll progress (0 → 1)
      let progress = (windowHeight - rect.top) / windowHeight;
      progress = Math.min(Math.max(progress, 0), 1);

      sectionRef.current.style.setProperty("--p", progress);
    };

    handleScroll(); // 🔥 IMPORTANT (initial call)

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="scroll-text-section">
      <h5 className="eyebrow">About Platform</h5>

      <h2 className="headline">
        Discover How Our Platform Turns Stem Cell Biology and AI Phenomics Into
        Predictive Insights
      </h2>

      <p className="description">
        Clarity in Every Cell. Insight in Every Pixel. Where Human Biology Meets
        Phenomics and AI to Predict Drug Response.
      </p>

      <CardSlider />
    </section>
  );
}


