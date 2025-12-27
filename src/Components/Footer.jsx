import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-container">

                <div className="footer-brand">
                    <h2 className="footer-logo">pixlbio</h2>
                    <p className="footer-tagline">
                        We combine human iPSC biology with AI powered phenomics to generate predictive, reproducible data for drug development and safety.
                    </p>
                    <div className="footer-socials">
                        <span className="social-icon">in</span> {/* Placeholder for LinkedIn icon */}
                    </div>
                    <p className="footer-copyright">Copyright © 2025 Pixl Bio AB. All Rights Reserved</p>
                </div>

                <div className="footer-links">
                    <div className="footer-col">
                        <h4>pixCells</h4>
                        <a href="#">Wild-type Cells</a>
                        <a href="#">pixHep™</a>
                        <a href="#">pixStellate™</a>
                        <a href="#">Co-Culture Models</a>
                        <a href="#">pixIO™</a>
                    </div>

                    <div className="footer-col">
                        <h4>pixCellPaint</h4>
                        <a href="#">Disease Models</a>
                        <a href="#">MASLD</a>
                        <a href="#">A1ATD</a>
                        <a href="#">PFIC2</a>
                        <a href="#">UCD</a>
                    </div>

                    <div className="footer-col">
                        <h4>pixCellServices</h4>
                        <a href="#">Other</a>
                        <a href="#">Custom models</a>
                    </div>

                    <div className="footer-col">
                        <h4>Resources</h4>
                        <a href="#">Download Center</a>
                        <a href="#">Blog</a>
                        <a href="#">Events</a>
                    </div>

                    <div className="footer-col">
                        <h4>About Us</h4>
                        <a href="#">Contact</a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom-links">
                <a href="#">Imprint</a>
                <a href="#">Terms & Conditions</a>
                <a href="#">Privacy Policy</a>
            </div>

        </footer>
    );
};

export default Footer;
