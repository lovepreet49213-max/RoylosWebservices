import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import HomePage from "./pages/HomePage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import BlogsSection from "./pages/BlogsSection";
import WebDesignDevelopment from "./pages/WebDesignDevelopment";





export default function App() {
  return (
    <Router>
      <Routes>
        {/* Main Home */}
        <Route path="/" element={<HomePage />} />

        {/* Other Routes */}
        <Route path="/Aboutus" element={<About />} />
        <Route path="/Contactus" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/WebDesignandDevelopment" element={<WebDesignDevelopment />} />
        <Route path="/AppDesignandDevelopment" element={<Services />} />
        <Route path="/SocialMediaMarketting" element={<Services />} />
        <Route path="/Seo" element={<Services />} />
        <Route path="/GoogleBusinessProfileManagement" element={<Services />} />
        <Route path="/CustomSolutions" element={<Services />} />
        <Route path="/Blog" element={<BlogsSection />} /> 

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <div className="h-screen flex items-center justify-center text-2xl">
              404 - Page Not Found
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
