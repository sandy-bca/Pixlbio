import React from 'react';
import { Link } from 'react-router-dom';
import './CallToAction.css';
import personImage from '../Assests/cta_full.png';

const CallToAction = () => {
    return (
        <section className="cta-section">
            <div className="cta-container">

                <div className="cta-content">
                    <h2 className="cta-headline">
                        Curious about Your <br />
                        next »pix«? <br />
                        Let's cell you on it.
                    </h2>
                    <Link to="/book-call">
                        <button className="cta-button">Book a call</button>
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default CallToAction;
