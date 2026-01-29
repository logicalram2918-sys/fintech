import React from "react";
import "./AboutUsSection.css"; // Don't forget to also have this CSS file in the same folder

function AboutUsSection() {
  return (
    <section className="about-us-section">
      <div className="container">
        <h2 className="section-title">About FinSource Global</h2>
        <p className="section-subtitle">
          Your Trusted Partner in Financial Growth.
        </p>

        <div className="about-content">
          <div className="about-text">
            <p>
              FinSource Global was founded with a simple yet powerful mission:
              to empower businesses by simplifying complex finance functions and
              providing crystal-clear financial clarity through strategic
              outsourcing and expert consulting. We understand the challenges
              businesses face in a rapidly evolving global market, and we are
              here to provide tailored solutions that drive efficiency and
              foster sustainable growth.
            </p>
            <p>
              With a diverse team of seasoned finance professionals, innovative
              technologists, and insightful business advisors, we seamlessly
              integrate as an extension of your team. Our collaborative approach
              ensures that we don't just provide services; we deliver tangible
              results that significantly impact your bottom line and strategic
              objectives.
            </p>
          </div>
          <div className="about-image">
            {/* Placeholder for an image that conveys professionalism, collaboration, or global reach */}
            <img
              src="https://via.placeholder.com/600x400?text=FinSource+Global+Team"
              alt="FinSource Global Team"
            />
          </div>
        </div>

        <div className="vision-mission-values">
          <div className="value-block">
            <h3>Our Vision</h3>
            <p>
              To be the most trusted global partner for finance transformation
              and outsourcing, recognized for our commitment to excellence and
              innovation.
            </p>
          </div>
          <div className="value-block">
            <h3>Our Mission</h3>
            <p>
              To empower businesses with scalable, smart, and strategic finance
              solutions that unlock long-term value and drive unparalleled
              success.
            </p>
          </div>
        </div>

        <div className="core-values-list">
          <h3>Core Values</h3>
          <ul>
            <li>
              <span>Integrity:</span> Upholding the highest ethical standards in
              all our dealings.
            </li>
            <li>
              <span>Expertise:</span> Continuously enhancing our knowledge to
              deliver superior financial insights.
            </li>
            <li>
              <span>Customer Focus:</span> Prioritizing client needs and
              building lasting partnerships.
            </li>
            <li>
              <span>Innovation:</span> Embracing new technologies and
              methodologies for smarter solutions.
            </li>
            <li>
              <span>Accountability:</span> Taking responsibility for our
              commitments and delivering on promises.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutUsSection;
