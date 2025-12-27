import React, { useEffect } from 'react';
import './AboutUsPage.css';

export default function AboutUsPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="about-page">
            <div className="about-hero">
                <h1>About <span className="about-highlight">Us</span></h1>
                <p>Pioneering the future of human biology, one pixel at a time.</p>
            </div>

            <div className="about-content">
                <div className="about-mission">
                    <h2>Our Mission</h2>
                    <p>
                        To accelerate drug discovery and reduce failure rates by providing the world's most physiologically relevant human models.
                        We believe that better models lead to better medicines.
                    </p>
                </div>

                <div className="about-stats">
                    <div className="stat-item">
                        <span className="stat-number">10+</span>
                        <span className="stat-label">Years of R&D</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">50+</span>
                        <span className="stat-label">Global Partners</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">1M+</span>
                        <span className="stat-label">Data Points</span>
                    </div>
                </div>
            </div>

            <div className="about-footer">
                <p>© 2024 pixlbio. About Us.</p>
            </div>
        </div>
    );
}
