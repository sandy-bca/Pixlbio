import React, { useEffect } from 'react';
import './PlatformPage.css';

export default function PlatformPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="platform-page">
            <div className="platform-hero">
                <h1 className="platform-title">
                    The <span className="gradient-text">pixlbio</span> Platform
                </h1>
                <p className="platform-subtitle">
                    Redefining predictive biology with human-centric models.
                    <br />Precision engineering meets biological complexity.
                </p>
            </div>

            <div className="platform-content">
                <div className="platform-grid">
                    <div className="platform-card">
                        <div className="card-icon">🧬</div>
                        <h3>Engineered Precision</h3>
                        <p>Our proprietary iPSC technology ensures consistent, reproducible human models for every study.</p>
                    </div>
                    <div className="platform-card">
                        <div className="card-icon">🔬</div>
                        <h3>Scalable Insights</h3>
                        <p>High-throughput screening capabilities without compromising biological relevance.</p>
                    </div>
                    <div className="platform-card">
                        <div className="card-icon">🚀</div>
                        <h3>Accelerated Discovery</h3>
                        <p>Reduce failure rates and fast-track candidates with better predictive data.</p>
                    </div>
                </div>

                <div className="platform-visual">
                    <div className="visual-circle"></div>
                    <div className="visual-text">
                        <h2>Beyond the Petri Dish</h2>
                        <p>Experience the next generation of in vitro modeling.</p>
                    </div>
                </div>
            </div>

            {/* Simple Footer for this page */}
            <div className="platform-footer">
                <p>© 2024 pixlbio. Shaping the future.</p>
            </div>
        </div>
    );
}
