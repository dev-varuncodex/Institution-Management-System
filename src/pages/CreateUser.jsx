import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import aboutImage from "../assets/About.jpeg"; // Replace with a leafy background if you want

const CreateUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Created:", formData);
    // Later: send this to backend (POST /api/users)
  };

  return (
    <Container fluid className="vh-100 d-flex align-items-center">
      <Row className="w-100 shadow rounded overflow-hidden">
        {/* Left Side */}
        <Col
          md={6}
          className="d-flex flex-column justify-content-center text-light p-5"
          style={{
            backgroundImage: `url(${aboutImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h2 className="fw-bold">Let’s Get Started</h2>
          <p>
            Create a new user account for Eagle Academy. Assign roles and get
            them onboard quickly.
          </p>
        </Col>

        {/* Right Side (Form) */}
        <Col md={6} className="bg-dark text-light p-5">
          <Card className="bg-dark text-light border-0">
            <Card.Body>
              <h3 className="mb-4">Sign Up</h3>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="number"
                    placeholder="Phone Number"
                    name="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="password"
                    placeholder="Confirm Password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="admin">Admin</option>
                  </Form.Select>
                </Form.Group>
                <Button type="submit" variant="success" className="w-100">
                  Create User
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CreateUser;
