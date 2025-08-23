import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import About from "./pages/About";  // ✅ Import About Page
import Contact from "./pages/Contact";
import Login from "./pages/Login";

const App = () => {
  // State for language selection (English / Hindi)
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  return (
    <Router>
      {/* Navbar */}
      <Navbar />

      {/* Page Routes */}
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={<Home selectedLanguage={selectedLanguage} />}
        />

        {/* Dynamic Course Page */}
        <Route
          path="/courses/:courseId"
          element={<Courses selectedLanguage={selectedLanguage} />}
        />

        {/* About Page ✅ */}
        <Route
          path="/about"
          element={<About selectedLanguage={selectedLanguage} />}
        />

        {/* Contact Page ✅ */}
        <Route
          path="/contact"
          element={<Contact selectedLanguage={selectedLanguage} />}
        />

        {/* Login Page */}
        <Route
          path="/login" 
          element={<Login selectedLanguage={selectedLanguage} />} />

      </Routes>

      {/* Footer with Language Selector */}
      <Footer onLanguageChange={setSelectedLanguage} />
    </Router>
  );
};

export default App;
