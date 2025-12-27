import React from 'react';
import './ServicesVisual.css';
import servicesImage from '../Assests/services_visual.png';

const ServicesVisual = () => {
    return (
        <section className="services-visual-section">
            <div className="services-visual-container">
                <img
                    src={servicesImage}
                    alt="Predictive Biology Visualization"
                    className="services-visual-img"
                />
            </div>
        </section>
    );
};

export default ServicesVisual;
