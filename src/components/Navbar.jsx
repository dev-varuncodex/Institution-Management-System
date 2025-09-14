import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  const defaultLogo = "src/assets/logo.png";      // Normal logo
  const loginLogo = "src/assets/logo-white.png";  // Logo for login page

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        isLoginPage ? "transparent-navbar" : "navbar-light bg-light shadow-sm"
      } py-3`}
    >
      <div className="container">
        {/* Logo */}
        <img
          src={isLoginPage ? loginLogo : defaultLogo}
          alt="Eagle Academy Logo"
          className="navbar-logo"
        />

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto fw-semibold">
            <li className="nav-item">
              <Link className="nav-link" to="/">HOME</Link>
            </li>

            {/* Dropdown Menu */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="coursesDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                COURSES
              </a>
              <ul className="dropdown-menu" aria-labelledby="coursesDropdown">
                <li><Link className="dropdown-item" to="/courses/python">Python Django</Link></li>
                <li><Link className="dropdown-item" to="/courses/mern">MERN Stack</Link></li>
                <li><Link className="dropdown-item" to="/courses/digital-marketing">Digital Marketing</Link></li>
                <li><Link className="dropdown-item" to="/courses/flutter">Flutter</Link></li>
                <li><Link className="dropdown-item" to="/courses/cybersecurity">Cybersecurity</Link></li>
              </ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">ABOUT US</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">CONTACT US</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/login">LOGIN</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/student">STUDENT</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/teacher">TEACHER</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/admin">ADMIN</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
