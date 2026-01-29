import React from "react";
import AboutUsSection from "../components/AboutUsSection"; // Import the existing AboutUsSection

function AboutPage() {
  return (
    <div className="page-container">
      <AboutUsSection /> {/* Render the existing AboutUsSection here */}
      {/* Add any other content specific to the About page */}
    </div>
  );
}

export default AboutPage;
