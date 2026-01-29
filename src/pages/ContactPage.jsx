import React from "react";
// import ContactForm from '../components/ContactForm'; // We will create this later

function ContactPage() {
  return (
    <div className="page-container">
      <h2 className="page-title">Get in Touch</h2>
      <p className="page-subtitle">
        We'd love to hear from you. Reach out to discuss your financial needs.
      </p>
      {/* <ContactForm /> */}
      {/* Placeholder for contact form or details */}
      <div
        style={{
          padding: "50px",
          textAlign: "center",
          fontSize: "1.2em",
          color: "#555",
        }}
      >
        <p>Email: info@finsourceglobal.com</p>
        <p>Phone: +91-XXX-XXX-XXXX</p>
        <p>Offices in Mumbai | Pune | Dubai | London</p>
      </div>
    </div>
  );
}

export default ContactPage;
