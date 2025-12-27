import React from 'react';
import './ServicesIntroduction.css';

const ServicesIntroduction = () => {
    return (
        <section className="services-intro-section">
            <div className="services-intro-container">

                <div className="services-label-wrapper">
                    <span className="services-dot"></span>
                    <span className="services-label">SERVICES / PRODUCTS</span>
                </div>

                <h2 className="services-headline">
                    <span className="text-black">Our Services and Products for the </span>
                    <br className="desktop-break" />
                    <span className="text-gray">Development of Predictive Biology</span>
                </h2>

                <p className="services-description">
                    From standardized iPSC-derived models to advanced phenomics and data analytics, our
                    solutions help researchers generate reliable data and actionable outcomes.
                </p>

            </div>
        </section>
    );
};

export default ServicesIntroduction;
