import React from 'react';
import './PartnerBenefits.css';

const benefits = [
    {
        title: "Human-relevant models",
        desc: "iPSC-derived cell modes that mirror human biology.",
        icon: "🧬"
    },
    {
        title: "Scalable phenomics",
        desc: "High-throughput imaging and standardized cell painting.",
        icon: "🔬"
    },
    {
        title: "AI-first analytics",
        desc: "From optimized plate layouts, to abundance of phenotypic features and predictive models – AI that learns biology.",
        icon: "📊"
    },
    {
        title: "Customizable studies",
        desc: "Tailored experiments and CRISPR-engineered genotypes.",
        icon: "⚙️"
    },
    {
        title: "Actionable delivery",
        desc: "Dashboards, structured data packages, and consultative insights.",
        icon: "📦"
    },
    {
        title: "Insight-as-a-Service",
        desc: "All your phenotypic data, analytics, and predictive models – unified in one intuitive platform.",
        icon: "💡"
    }
];

const PartnerBenefits = () => {
    return (
        <section className="partner-benefits-section">
            <div className="partner-container">

                <div className="partner-left">
                    <div className="partner-label">
                        <span className="dot"></span> BENEFITS
                    </div>
                    <h2 className="partner-headline">
                        Partner With <span className="pink-text">pixlbio</span> for <br />
                        Predictive Insights and <br />
                        Reproducible Data
                    </h2>
                    <p className="partner-desc">
                        Our platform unites human-relevant biology with intelligent
                        automation to deliver clarity, consistency, and predictive insight in
                        every experiment.
                    </p>
                </div>

                <div className="partner-right">
                    <div className="benefits-grid">
                        {benefits.map((item, index) => (
                            <div className="benefit-item" key={index}>
                                <div className="benefit-icon-box">
                                    <span className="benefit-icon">{item.icon}</span>
                                </div>
                                <div className="benefit-text">
                                    <h4 className="benefit-title">{item.title}</h4>
                                    <p className="benefit-desc">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default PartnerBenefits;
