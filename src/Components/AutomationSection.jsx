import React, { useState, useEffect } from "react";
import "./AutomationSection.css";
import automationImage from "../Assests/lab_automation_robot.png";
// Re-using existing icons/images as placeholders since generation quota is hit
// In a real app, these would be distinct high-res photos
import microscopeImage from "../Assests/microscope_cell.png";
import cellImage from "../Assests/cell_model.png";

const slides = [
    {
        id: 1,
        image: automationImage,
        alt: "Lab Automation Robot",
        duration: 5000,
    },
    {
        id: 2,
        image: microscopeImage, // Placeholder
        alt: "Digital Microscope Analysis",
        duration: 5000,
    },
    {
        id: 3,
        image: cellImage, // Placeholder
        alt: "Cellular Model",
        duration: 5000,
    },
];

export default function AutomationSection() {
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // 5 seconds per slide

        return () => clearInterval(interval);
    }, []);

    const handleDotClick = (index) => {
        setActiveSlide(index);
    };

    return (
        <section className="automation-section">
            <div className="automation-header">
                <div className="header-left">
                    <span className="section-eyebrow">AUTOMATION AT THE CORE</span>
                    <h2 className="section-headline">
                        Clarity from Complexity.<br />
                        Automation That Sees<br />
                        What Others Miss.
                    </h2>
                </div>
                <div className="header-right">
                    <p className="section-description">
                        Our service automates key processes — from data collection to
                        analysis and physical operations. This allows you to reduce time,
                        reduce the human factor, and increase the accuracy of results.
                    </p>
                </div>
            </div>

            <div className="automation-media-container">
                <div className="media-wrapper">
                    {slides.map((slide, index) => (
                        <img
                            key={slide.id}
                            src={slide.image}
                            alt={slide.alt}
                            className={`automation-image ${index === activeSlide ? "active" : ""}`}
                        />
                    ))}

                    <div className="play-button-overlay">
                        <div className="play-icon">▶</div>
                    </div>
                </div>

                <div className="carousel-progress-container">
                    {/* Clickable progress segments */}
                    {slides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className={`progress-segment ${index === activeSlide ? "active" : ""}`}
                            onClick={() => handleDotClick(index)}
                        >
                            <div className="progress-fill"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
