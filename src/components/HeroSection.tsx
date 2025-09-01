import React from 'react';

const HeroSection: React.FC = () => (
  <section className="hero-section">
    <div className="hero-content">
      <h1>Celebrate Love, Capture Memories</h1>
      <p>Wedding Photography by Vihaan Bhatt</p>
      <p className="hero-description">
        Creating timeless memories of your most precious moments with artistic vision and heartfelt storytelling
      </p>
      <div className="hero-buttons">
        <a href="/portfolio" className="cta-button primary">View Portfolio</a>
        <a href="/booking" className="cta-button secondary">Book Consultation</a>
      </div>
    </div>
  </section>
);

export default HeroSection;
