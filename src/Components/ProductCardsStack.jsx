import React from 'react';
import './ProductCardsStack.css';
import cellPattern from '../Assests/card_cell_pattern.png';

const products = [
    {
        id: 1,
        title: "pixCells",
        subtitle: "pixCells — human iPSC-derived models",
        description: "Human iPSC-derived hepatocytes, stellates, and organoids engineered for physiological relevance, scalability, and stability. Available as wild-type, custom, or CRISPR-edited disease models.",
        bgColor: "#f3f4f6", // Light Gray
        textColor: "#1f2937"
    },
    {
        id: 2,
        title: "pixMedia",
        subtitle: "pixMedia — Optimized Growth Medium",
        description: "Our proprietary growth medium is specifically formulated to support the long-term viability and phenotypic stability of iPSC-derived cells, ensuring consistent results across all your screens.",
        bgColor: "#fce7f3", // Light Pink
        textColor: "#831843"
    },
    {
        id: 3,
        title: "pixServices",
        subtitle: "pixServices — Custom Assay Development",
        description: "Partner with our team of experts to develop bespoke phenotypic screening assays. We provide end-to-end support from model selection to data analysis, tailored to your specific therapeutic targets.",
        bgColor: "#e0e7ff", // Light Indigo
        textColor: "#3730a3"
    }
];

const ProductCardsStack = () => {
    return (
        <section className="product-cards-section">
            <div className="product-cards-container">
                {products.map((product, index) => (
                    <div
                        key={product.id}
                        className="product-card"
                        style={{
                            backgroundColor: product.bgColor,
                            top: `${100 + (index * 40)}px` // Sticky stacking offset
                        }}
                    >
                        <div className="product-card-content">
                            <h2 className="product-title" style={{ color: product.textColor }}>{product.title}</h2>
                            <h3 className="product-subtitle">{product.subtitle}</h3>
                            <p className="product-description">{product.description}</p>
                        </div>
                        <div className="product-card-image-wrapper">
                            {/* Using the same pattern image for all, or placeholders if preferred. User asked for 'same petan' */}
                            <img src={cellPattern} alt="Cell Pattern" className="product-card-img" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductCardsStack;
