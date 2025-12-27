import React, { useEffect } from 'react';
import './PixCellServicesPage.css';

export default function PixCellServicesPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="services-page">
            <div className="services-hero">
                <h1 className="services-title">
                    pixCell<span className="services-highlight">Services</span>
                </h1>
                <p className="services-subtitle">
                    Expert partnership for your most challenging biological questions.
                    <br />From assay development to high-throughput screening.
                </p>
            </div>

            <div className="services-grid-container">
                <div className="service-box">
                    <div className="service-icon">🔬</div>
                    <h3>Custom Model Generation</h3>
                    <p>We build bespoke iPSC-derived models tailored to your specific disease targets and genetic backgrounds.</p>
                </div>
                <div className="service-box">
                    <div className="service-icon">🧪</div>
                    <h3>Assay Development</h3>
                    <p>Robust, reproducible assays designed to interrogate complex phenotypes in a high-throughput format.</p>
                </div>
                <div className="service-box">
                    <div className="service-icon">📊</div>
                    <h3>Screening & Profiling</h3>
                    <p>Leverage our automated platform to screen compounds and profile mechanisms of action at scale.</p>
                </div>
                <div className="service-box">
                    <div className="service-icon">🧬</div>
                    <h3>Consulting</h3>
                    <p>Strategic guidance on incorporating advanced human models into your drug discovery pipeline.</p>
                </div>
            </div>

            <div className="services-cta-banner">
                <h2>Ready to accelerate your research?</h2>
                <button className="services-btn">Partner with Us</button>
            </div>

            <div className="services-footer">
                <p>© 2024 pixlbio. Service excellence.</p>
            </div>
        </div>
    );
}
