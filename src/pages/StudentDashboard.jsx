import React from "react";
import { Container, Row, Col, Card, Nav, Navbar, ProgressBar, ListGroup, Button } from "react-bootstrap";

const lessonsData = [
  { name: "Algorithms", score: 95 },
  { name: "Data Structures", score: 88 },
  { name: "DBMS", score: 76 },
  { name: "Operating Systems", score: 92 },
];

const tasks = [
  { title: "Assignment 1", status: "Pending", due: "2025-09-20" },
  { title: "Project Report", status: "Submitted", due: "2025-09-22" },
  { title: "Lab Work", status: "Approved", due: "2025-09-25" },
];

const StudentDashboard = () => {
  return (
    <Container fluid className="p-0">
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Navbar.Brand href="#home" className="px-3">🎓 Eagle Academy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#courses">📘 My Courses</Nav.Link>
            <Nav.Link href="#tasks">✅ My Tasks</Nav.Link>
            <Nav.Link href="#progress">📊 Progress</Nav.Link>
            <Nav.Link href="#profile">⚙️ Profile</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Row className="m-3">
        {/* Sidebar */}
        <Col md={2} className="bg-light p-3 shadow-sm rounded">
          <ListGroup>
            <ListGroup.Item action href="#courses">📘 My Courses</ListGroup.Item>
            <ListGroup.Item action href="#tasks">✅ My Tasks</ListGroup.Item>
            <ListGroup.Item action href="#progress">📊 Progress</ListGroup.Item>
            <ListGroup.Item action href="#profile">⚙️ Profile</ListGroup.Item>
            <ListGroup.Item action variant="danger">🚪 Logout</ListGroup.Item>
          </ListGroup>
        </Col>

        {/* Main Content */}
        <Col md={10}>
          {/* Welcome Section */}
          <Card className="mb-4 shadow-sm">
            <Card.Body>
              <h4>👋 Welcome back, Student!</h4>
              <p>You have <b>3 new tasks</b> due this week. Stay consistent 🚀</p>
              <Button variant="primary">Go to My Tasks</Button>
            </Card.Body>
          </Card>

          {/* Courses & Progress */}
          <Row>
            <Col md={6}>
              <Card className="mb-4 shadow-sm">
                <Card.Header>📘 My Courses</Card.Header>
                <ListGroup variant="flush">
                  {lessonsData.map((lesson, idx) => (
                    <ListGroup.Item key={idx}>
                      <b>{lesson.name}</b>
                      <ProgressBar now={lesson.score} label={`${lesson.score}%`} className="mt-2" />
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="mb-4 shadow-sm">
                <Card.Header>✅ My Tasks</Card.Header>
                <ListGroup variant="flush">
                  {tasks.map((task, idx) => (
                    <ListGroup.Item key={idx}>
                      <b>{task.title}</b> - {task.status} <br />
                      <small>Due: {task.due}</small>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default StudentDashboard;
