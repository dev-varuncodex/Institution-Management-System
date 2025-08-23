import React from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import "./Footer.css";

function Footer({ onLanguageChange }) {
  return (
    <footer className="footer">
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <a href="#">Back to top</a>
      </div>

      <Container className="footer-section">
        <Row>
          <Col className="footer-column mb-4">
            <h4>Get to Know Us</h4>
            <a href="/about">About Eagle Academy</a>
          </Col>
          <Col className="footer-column mb-4">
            <h4>Connect with Us</h4>
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
          </Col>
          <Col className="footer-column mb-4">
            <h4>Login / SignUp</h4>
            <a href="/login">Your Account</a>
          </Col>
          <Col className="footer-column mb-4">
            <h4>Customer Care</h4>
            <span>Contact: +91 9999999999</span>
            <span>Email : eagle@gmail.com</span>
          </Col>
        </Row>
      </Container>

      <div className="footer-bottom">
        <img src="src/assets/logo-white.png" alt="Eagle Academy Logo" />
        <Form.Select
          size="sm"
          onChange={(e) => onLanguageChange(e.target.value)}
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
        </Form.Select>
        <span className="country">India</span>
      </div>
    </footer>
  );
}

export default Footer;
