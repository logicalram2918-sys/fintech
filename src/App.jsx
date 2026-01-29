import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"; // Import the new Navbar
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import "./App.css"; // Global App styles
// No longer importing Header, HeroSection, ServicesSection, WhyChooseUs directly here

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar /> {/* Navbar stays across all pages */}
        <main className="app-main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Add more routes here as needed */}
          </Routes>
        </main>
        <footer className="app-footer">
          <p>
            &copy; {new Date().getFullYear()} FinSource Global. All rights
            reserved.
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
