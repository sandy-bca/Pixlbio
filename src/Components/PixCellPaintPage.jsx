import React, { useEffect } from 'react';
import './PixCellPaintPage.css';
import personImage from '../Assests/cta_full.png'; // Using the available project image (Note: 'Assests' directory name typo matched)

export default function PixCellPaintPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="paint-page">
            <div className="paint-hero">
                <span className="paint-badge">New Technology</span>
                <h1 className="paint-title">
                    pixCell<span className="paint-highlight">Paint</span>
                </h1>
                <p className="paint-subtitle">
                    Visualizing cellular complexity like never before.
                    <br />High-content imaging meets deep learning.
                </p>
            </div>

            <div className="paint-showcase">
                <div className="paint-text-content">
                    <h2>The Art of Discovery</h2>
                    <p>
                        pixCellPaint combines multiplexed staining with advanced image analysis to profile thousands of morphological features simultaneously.
                        Turn microscopic images into rich, quantitative data profiles.
                    </p>
                    <ul className="paint-features">
                        <li>🎨 Multiplexed Staining Protocols</li>
                        <li>🤖 AI-Driven Feature Extraction</li>
                        <li>📊 High-Dimensional Data Analysis</li>
                    </ul>
                </div>

                {/* "Project Person" Image Section as requested */}
                <div className="paint-image-card">
                    <img src={personImage} alt="Lead Scientist" className="paint-person-img" />
                    <div className="paint-card-overlay">
                        <h3>Dr. Sarah Chen</h3>
                        <p>Lead Scientist, Imaging</p>
                    </div>
                </div>
            </div>

            <div className="paint-footer">
                <p>© 2024 pixlbio. Visualize the unknown.</p>
            </div>
        </div>
    );
}
