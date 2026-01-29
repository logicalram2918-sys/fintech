import React from "react";
import "./ServicesSection.css"; // Specific styles for this section

function ServicesSection() {
  const coreServices = [
    {
      title: "Finance Process Outsourcing",
      description:
        "Streamline your operations with our expert outsourcing services for accounts payable, general ledger, payroll, and financial reporting.",
      icon: "📊", // Placeholder icon, replace with actual SVG/image later
    },
    {
      title: "Finance Consulting",
      description:
        "Gain strategic insights with CFO support, business forecasting, financial modeling, risk advisory, and working capital optimization.",
      icon: "📈",
    },
    {
      title: "Supply Chain Finance",
      description:
        "Optimize cash flow and vendor payments through tailored solutions, trade finance, and inventory forecasting.",
      icon: "🔗",
    },
    {
      title: "Analytics & Digital Transformation",
      description:
        "Leverage data for growth with finance automation, dashboard reporting, ERP integration, and cost optimization analytics.",
      icon: "💻",
    },
  ];

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Our Core Services</h2>
        <p className="section-subtitle">
          Empowering your business with scalable, smart, and strategic finance
          solutions.
        </p>

        <div className="services-grid">
          {coreServices.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
