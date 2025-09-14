import React from "react";
import aboutImage from "../assets/About.jpeg";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Row,
  Col,
  Card,
  ListGroup,
  Navbar,
  Button,
} from "react-bootstrap";

const AdminDashboard = () => {
  const projects = [
    { title: "Web Development", tasks: 10, progress: 90, color: "primary" },
    { title: "Mobile App Design", tasks: 12, progress: 65, color: "success" },
    { title: "Facebook Brand Kit", tasks: 8, progress: 45, color: "warning" },
  ];

  const tasksToday = [
    { title: "Mobile App", desc: "Prepare Figma file" },
    { title: "UX Wireframes", desc: "Design UI wireframes" },
    { title: "Mobile App", desc: "Research" },
  ];

  const stats = [
    { title: "Tracked Time", value: "28h" },
    { title: "Finished Tasks", value: "18" },
    { title: "New Projects", value: "5" },
  ];

  const calendarEvents = [
    { time: "10:00", event: "Facebook Brand Design" },
    { time: "13:20", event: "Task Management" },
    { time: "15:00", event: "Team Meetup" },
    { time: "11:00", event: "Mobile App Review" },
  ];

  const navigate = useNavigate();

  return (
    <Container fluid className="p-0">
      {/* Top Navbar */}
      <Navbar bg="light" className="px-3 shadow-sm mb-4">
        <Navbar.Brand>⚙️ Admin Dashboard</Navbar.Brand>
        <div className="ms-auto d-flex align-items-center">
          <Button
            variant="dark"
            size="sm"
            onClick={() => navigate("/create-user")}
          >
            ➕ Add New User
          </Button>
        </div>
      </Navbar>

      <Row className="mx-3">
        {/* Sidebar */}
        <Col md={2} className="bg-light shadow-sm p-3 rounded">
          <Card className="mb-3 text-center border-0">
            <Card.Body>
              <img
                src={aboutImage}
                alt="Eagle Academy"
                className="rounded-circle mb-2"
              />
              <h6>Admin User</h6>
              <small>admin@academy.com</small>
            </Card.Body>
          </Card>

          <ListGroup>
            <ListGroup.Item action>📊 Dashboard</ListGroup.Item>
            <ListGroup.Item action>👥 Manage Users</ListGroup.Item>
            <ListGroup.Item action>📘 Manage Courses</ListGroup.Item>
            <ListGroup.Item action>📝 Assign Tasks</ListGroup.Item>
            <ListGroup.Item action>✅ Validate Tasks</ListGroup.Item>
            <ListGroup.Item action>📈 Reports</ListGroup.Item>
            <ListGroup.Item action variant="danger">
              🚪 Logout
            </ListGroup.Item>
          </ListGroup>
        </Col>

        {/* Main Content */}
        <Col md={7}>
          <h5 className="mb-3">Hello, Admin 👋</h5>

          {/* Projects Section */}
          <Row>
            {projects.map((p, idx) => (
              <Col md={4} key={idx}>
                <Card className={`text-white mb-3 bg-${p.color}`}>
                  <Card.Body>
                    <h6>{p.title}</h6>
                    <p>{p.tasks} tasks</p>
                    <div className="progress">
                      <div
                        className="progress-bar bg-light"
                        role="progressbar"
                        style={{ width: `${p.progress}%` }}
                      >
                        {p.progress}%
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Tasks + Stats */}
          <Row>
            <Col md={6}>
              <Card className="mb-3 shadow-sm">
                <Card.Header>📋 Tasks for Today</Card.Header>
                <ListGroup variant="flush">
                  {tasksToday.map((t, idx) => (
                    <ListGroup.Item key={idx}>
                      <b>{t.title}</b>
                      <br />
                      <small>{t.desc}</small>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="mb-3 shadow-sm">
                <Card.Header>📊 Statistics</Card.Header>
                <Card.Body>
                  {stats.map((s, idx) => (
                    <div key={idx} className="mb-2">
                      <h6>{s.title}</h6>
                      <p className="fw-bold">{s.value}</p>
                    </div>
                  ))}
                  <Card className="p-2 text-center border-0 bg-light">
                    <h6>Upgrade Plan</h6>
                    <p className="mb-0">$9.99 / month</p>
                  </Card>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>

        {/* Calendar Sidebar */}
        <Col md={3}>
          <Card className="shadow-sm mb-3">
            <Card.Header>📅 Calendar</Card.Header>
            <ListGroup variant="flush">
              {calendarEvents.map((c, idx) => (
                <ListGroup.Item key={idx}>
                  <b>{c.time}</b> - {c.event}
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
