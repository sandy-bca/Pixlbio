import React, { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="navbar-wrapper">
      <nav className="navbar-pill">
        <Link to="/" className="nav-logo" style={{ textDecoration: 'none', color: '#130b0b' }}>pixlbio</Link>

        {/* Desktop Menu */}
        <ul className={`nav-menu ${isMobileMenuOpen ? 'hidden' : ''}`}>
          <li className="nav-item">
            <Link to="/platform" style={{ textDecoration: 'none', color: 'inherit' }}>Platform</Link>
          </li>
          <li className="nav-item has-dropdown mega-dropdown-parent">
            <span className="nav-item-link">pixCells</span>
            <div className="dropdown">
              <p>iPSC Models</p>
              <p>Disease Modeling</p>
              <p>Custom Lines</p>
            </div>
          </li>

          <li className="nav-item">
            <Link to="/pixcellpaint" style={{ textDecoration: 'none', color: 'inherit' }}>pixCellPaint</Link>
          </li>
          <li className="nav-item">
            <Link to="/services" style={{ textDecoration: 'none', color: 'inherit' }}>pixCellServices</Link>
          </li>

          <li className="nav-item has-dropdown mega-dropdown-parent">
            <span className="nav-item-link">Resources</span>
            <div className="mega-menu" style={{ width: "900px", left: "60%" }}>
              <div className="mega-menu-grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "30px" }}>
                <div className="mega-item">
                  <div className="mega-icon-box pink"><span className="emoji-icon">🟣</span></div>
                  <div className="mega-item-content">
                    <div className="item-title">Knowledge Hub</div>
                    <p className="item-desc">Explore our library of whitepapers, case studies, and technical resources</p>
                  </div>
                </div>
                <div className="mega-item">
                  <div className="mega-icon-box purple"><span className="emoji-icon">✳️</span></div>
                  <div className="mega-item-content">
                    <div className="item-title">Blog</div>
                    <p className="item-desc">Exploring the science, technology, and impact behind predictive biology.</p>
                  </div>
                </div>
                <div className="mega-item">
                  <div className="mega-icon-box pink"><span className="emoji-icon">♾️</span></div>
                  <div className="mega-item-content">
                    <div className="item-title">Events</div>
                    <p className="item-desc">Here you can explore all of our upcoming, active, and past events.</p>
                  </div>
                </div>
              </div>
            </div>
          </li>

          <li className="nav-item">
            <Link to="/about" style={{ textDecoration: 'none', color: 'inherit' }}>About Us</Link>
          </li>
        </ul>

        {/* Mobile Menu Toggle */}
        <div className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? '✕' : '☰'}
        </div>

        {/* Right Side Buttons */}
        <div className="nav-actions desktop-only">
          <button className="cart-btn">
            🛒
          </button>
          <Link to="/book-call">
            <button className="book-call-btn">
              Book a call
            </button>
          </Link>
        </div>

      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <ul className="mobile-nav-list">
            <li><Link to="/platform" onClick={() => setIsMobileMenuOpen(false)}>Platform</Link></li>
            <li><Link to="/pixcellpaint" onClick={() => setIsMobileMenuOpen(false)}>pixCellPaint</Link></li>
            <li><Link to="/services" onClick={() => setIsMobileMenuOpen(false)}>pixCellServices</Link></li>
            <li><Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link></li>
            <li><Link to="/book-call" onClick={() => setIsMobileMenuOpen(false)}>Book a Call</Link></li>
          </ul>
        </div>
      )}
    </div>
  );
}
