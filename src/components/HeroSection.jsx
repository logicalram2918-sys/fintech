import React from "react";
import "./HeroSection.css"; // Import specific CSS for the HeroSection

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h2 className="hero-headline">Outsource Smart. Operate Better.</h2>
        <p className="hero-subheadline">
          Delivering expert finance consulting and outsourcing solutions to help
          your business scale, optimize, and thrive in a dynamic global market.
        </p>
        {/* Optional: Add a call-to-action button specific to the hero section */}
        {/* <button className="hero-cta-button">Learn How We Can Help</button> */}
      </div>
    </section>
  );
}

export default HeroSection;
