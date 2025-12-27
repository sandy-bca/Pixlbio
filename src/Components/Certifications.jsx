import React from "react";
import "./Certifications.css";

export default function Certifications() {
    return (
        <section className="certifications-section">
            <h2 className="cert-title">Trusted & Certified</h2>

            <div className="cert-grid">
                {/* Card 1: ISO */}
                <div className="cert-card">
                    <div className="cert-icon-circle">
                        <span className="cert-emoji">✔️</span>
                        {/* Placeholder for the ISO visual */}
                    </div>
                    <p className="cert-text">
                        Pixl Bio Ltd. has been assessed and approved to<br />
                        ISO 9001:2015 Quality Management System.
                    </p>
                </div>

                {/* Card 2: 3Rs */}
                <div className="cert-card">
                    <div className="cert-icon-circle">
                        <span className="cert-text-icon">3Rs</span>
                    </div>
                    <p className="cert-text">
                        Proud member of the 3Rs Collaborative's<br />
                        Microphysiological Systems initiative.
                    </p>
                </div>

                {/* Card 3: Gold Award */}
                <div className="cert-card">
                    <div className="cert-icon-rect">
                        <span className="gold-label">GOLD AWARD</span>
                    </div>
                    <p className="cert-title-small">NUS Green Impact</p>
                    <p className="cert-text">
                        Green Impact<br />
                        Gold Award winnings organization.
                    </p>
                </div>

            </div>
        </section>
    );
}
