import React from "react";
import Header from "../components/Header"; // Assuming Header component remains as it is
import HeroSection from "../components/HeroSection";

function HomePage() {
  return (
    <>
      <Header /> {/* The existing header with title, tagline, CTA */}
      <HeroSection /> {/* The existing hero section */}
      {/* You can add more sections specific to the home page here if needed */}
    </>
  );
}

export default HomePage;
