import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CreateUser from "./pages/CreateUser";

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

        {/* student Page */}
        <Route
          path="/student" 
          element={<StudentDashboard selectedLanguage={selectedLanguage} />} />
          
        {/* Teacher Page */}
        <Route
          path="/teacher" 
          element={<TeacherDashboard selectedLanguage={selectedLanguage} />} />
          
        {/* Admin Page */}
        <Route
          path="/admin" 
          element={<AdminDashboard selectedLanguage={selectedLanguage} />} />

        {/* UserCreation Page */}
        <Route
          path="/create-user" 
          element={<CreateUser selectedLanguage={selectedLanguage} />} />

      </Routes>

      {/* Footer with Language Selector */}
      <Footer onLanguageChange={setSelectedLanguage} />
    </Router>
  );
};

export default App;
