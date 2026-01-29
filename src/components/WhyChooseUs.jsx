import React from "react";
import "./WhyChooseUs.css";

function WhyChooseUs() {
  const reasons = [
    {
      title: "Domain Expertise",
      description:
        "Leverage our deep industry knowledge and specialized financial acumen across various sectors.",
      icon: "💡", // Placeholder icon
    },
    {
      title: "Global Delivery Capabilities",
      description:
        "Access our expansive network and resources to deliver seamless financial solutions worldwide.",
      icon: "🌍", // Placeholder icon
    },
    {
      title: "Scalable & Cost-Efficient Solutions",
      description:
        "Optimize your budget and scale operations effortlessly with our flexible and tailored services.",
      icon: "💰", // Placeholder icon
    },
    {
      title: "Secure & Compliant Operations",
      description:
        "Rest assured with our robust security protocols and adherence to global financial regulations.",
      icon: "🔒", // Placeholder icon
    },
    {
      title: "Technology-Driven Execution",
      description:
        "Benefit from cutting-edge tools and automation for enhanced efficiency and accuracy in all finance processes.",
      icon: "⚙️", // Placeholder icon
    },
  ];

  return (
    <section className="why-choose-us-section">
      <div className="container">
        <h2 className="section-title">Why Choose Us?</h2>
        <p className="section-subtitle">
          Partner with FinSource Global for unparalleled financial solutions.
        </p>

        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <div className="reason-icon">{reason.icon}</div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-description">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Client Testimonial Integration */}
        <div className="testimonial-block">
          <blockquote>
            “With FinSource Global, we reduced finance processing costs by over
            30% and gained real-time visibility into key financials.”
          </blockquote>
          <p className="testimonial-author">— Client Testimonial</p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
