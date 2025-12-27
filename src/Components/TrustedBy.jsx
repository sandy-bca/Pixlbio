import React from "react";
import "./TrustedBy.css";
import trustedVisual from "../Assests/trusted_visual_v2.png";
import TestimonialSlider from "./TestimonialSlider";

export default function TrustedBy() {
    return (
        <section className="trusted-by-section">
            <h2 className="trusted-headline">
                Trusted by 11 of the <span className="highlight-pink">Top 20</span> Global
                <br />
                Pharmaceutical Companies.
            </h2>
            <p className="trusted-description">
                Our pixCell portfolio seamlessly integrates into custom data generation
                projects—from functional assays (pixCellServices) to phenomic analysis
                (pixCellPaint)—delivering ready-to-use data at your fingertips.
            </p>

            <div className="trusted-visual-container">
                <img src={trustedVisual} alt="Interactive Visual" className="trusted-visual-img" />
            </div>

            {/* Slider Below Image */}
            <div className="testimonial-section-wrapper">
                <TestimonialSlider />
            </div>
        </section>
    );
}
