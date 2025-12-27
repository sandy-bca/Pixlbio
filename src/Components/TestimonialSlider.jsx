import React, { useState, useEffect } from "react";
import "./TestimonialSlider.css";

const testimonials = [
    {
        id: 1,
        quote: (
            <>
                <span className="purple-text">pixlbio</span>’s cellular models have significantly improved our Go-No/Go
                translational decisions across multiple programs over the years at
                Deep Genomics. The hepatic cell systems are far superior and
                physiologically relevant compared to commonly used cell lines. More
                recently, we have begun testing disease variant carrying models,
                further improving translatability of our screening systems. Working
                with both the BD and technical support teams at pixlbio has been an
                excellent experience. Response times have been very fast and
                technical support and information provided has been above and
                beyond on a regular basis. We are looking forward to working on
                additional systems coming from the pixlbio team.
            </>
        ),
        author: "Denis Gallagher",
        role: "Principal Scientist, Deep Genomics",
        avatar: "https://ui-avatars.com/api/?name=Denis+Gallagher&background=random" // Placeholder
    },
    {
        id: 2,
        quote: (
            <>
                The scalability of <span className="purple-text">pixlbio</span>'s platform allowed us to screen thousands of compounds rapidly.
                Their data quality is unmatched in the industry, providing us with clear insights that accelerated our
                drug discovery pipeline by months. The automated systems are a game-changer for high-throughput screening.
            </>
        ),
        author: "Sarah Jenkins",
        role: "Director of Screening, BioFuture Labs",
        avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random"
    },
    {
        id: 3,
        quote: (
            <>
                We were impressed by the precision of the phenomic analysis tools.
                <span className="purple-text">pixlbio</span> has truly set a new standard for cellular modeling reliability.
                The integration with our existing workflows was seamless, and the support team was there every step of the way.
            </>
        ),
        author: "Dr. Michael Chen",
        role: "VP of Research, CellTech Solutions",
        avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=random"
    },
    {
        id: 4,
        quote: (
            <>
                The customizable liver models provided by <span className="purple-text">pixlbio</span> enabled
                us to identify toxicity risks early in development. This saved us significant resources and time.
                Their commitment to reproducing physiologically accurate models is clearly evident in the data we see.
            </>
        ),
        author: "Elena Rodriguez",
        role: "Lead Toxicologist, FuturePharma",
        avatar: "https://ui-avatars.com/api/?name=Elena+Rodriguez&background=random"
    }
];

export default function TestimonialSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-slide effect (1 second)
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    return (
        <div className="testimonial-slider-container">
            <div className="testimonial-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {testimonials.map((item) => (
                    <div className="testimonial-slide" key={item.id}>
                        <div className="testimonial-card">
                            <p className="testimonial-quote">“{item.quote}”</p>
                            <div className="testimonial-author-box">
                                <img
                                    src={item.avatar}
                                    alt={item.author}
                                    className="author-avatar"
                                />
                                <div className="author-info">
                                    <h4 className="author-name">{item.author}</h4>
                                    <p className="author-role">{item.role}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="slider-dots">
                {testimonials.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${index === currentIndex ? "active" : ""}`}
                        onClick={() => goToSlide(index)}
                    ></span>
                ))}
            </div>
        </div>
    );
}
