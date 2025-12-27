import React from "react";
import "./FeatureColumns.css";

export default function FeatureColumns() {
    return (
        <section className="feature-columns-section">
            <div className="feature-grid">
                <div className="feature-item">
                    <h3 className="feature-title">Automated Experimentation</h3>
                    <p className="feature-description">
                        From Design to Execution — Fully Automated Integrated robotics
                        handle experimental setup, perturbations, and cell painting with
                        precision and consistency. Every step — from sample handling to
                        imaging — runs seamlessly, minimizing variability and human
                        intervention.
                    </p>
                </div>

                <div className="feature-item">
                    <h3 className="feature-title">Intelligent Data Generation</h3>
                    <p className="feature-description">
                        High-Quality, Reproducible Data — At Scale Our platform captures and
                        manages cellular data through automated imaging and quality control
                        pipelines. AI ensures each dataset meets the highest standards for
                        reproducibility, enabling confident discovery and scalable
                        experimentation.
                    </p>
                </div>

                <div className="feature-item">
                    <h3 className="feature-title">Predictive Modeling</h3>
                    <p className="feature-description">
                        From Phenotypic Signatures to Actionable Insights Advanced AI models
                        analyze complex phenotypic data to uncover mechanisms of action,
                        identify potential toxicities, and predict drug responses. This
                        transforms raw image data into predictive insights for safer,
                        faster, and more effective drug development.
                    </p>
                </div>
            </div>
        </section>
    );
}
