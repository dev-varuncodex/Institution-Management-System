import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  ProgressBar,
  Table,
  ListGroup,
  Navbar,
  Nav,
} from "react-bootstrap";

const TeacherDashboard = () => {
  // Dummy Data
  const stats = [
    { title: "Total Students", value: 1220, color: "primary" },
    { title: "Total Courses", value: 12, color: "success" },
    { title: "Assignments", value: 45, color: "warning" },
    { title: "Faculty Room", value: 10, color: "danger" },
  ];

  const courseActivities = 75;

  const studentData = [
    { name: "Glenn Maxwell", score: 80, grade: "Excellent", status: "Pass" },
    { name: "Cathie Heavan", score: 70, grade: "Average", status: "Pass" },
    { name: "Yedgar Gil", score: 50, grade: "Poor", status: "Fail" },
    { name: "Preeth Singh", score: 90, grade: "Excellent", status: "Pass" },
  ];

  const notices = [
    { title: "Special Exams - Spring 2025", author: "Admin" },
    { title: "Extension Notice - Admission", author: "Registrar" },
    { title: "Scholarship Updates", author: "Academics" },
    { title: "COVID-19 Vaccination Survey", author: "Health Unit" },
  ];

  return (
    <Container fluid className="p-0">
      {/* Top Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Navbar.Brand className="px-3">👨‍🏫 Teacher Dashboard</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link href="#overview">Overview</Nav.Link>
            <Nav.Link href="#students">Students</Nav.Link>
            <Nav.Link href="#courses">Courses</Nav.Link>
            <Nav.Link href="#assignments">Assignments</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Row className="m-3">
        {/* Sidebar */}
        <Col md={2} className="bg-light shadow-sm p-3 rounded">
          <ListGroup>
            <ListGroup.Item action>📊 Dashboard</ListGroup.Item>
            <ListGroup.Item action>👩‍🎓 Students</ListGroup.Item>
            <ListGroup.Item action>📘 Courses</ListGroup.Item>
            <ListGroup.Item action>📝 Assignments</ListGroup.Item>
            <ListGroup.Item action>📅 Calendar</ListGroup.Item>
            <ListGroup.Item action variant="danger">
              🚪 Logout
            </ListGroup.Item>
          </ListGroup>
        </Col>

        {/* Main Content */}
        <Col md={10}>
          {/* Stats Row */}
          <Row>
            {stats.map((s, idx) => (
              <Col md={3} key={idx}>
                <Card className={`text-center mb-3 border-${s.color}`}>
                  <Card.Body>
                    <h5>{s.title}</h5>
                    <h3 className={`text-${s.color}`}>{s.value}</h3>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Course Activities + Progress */}
          <Row>
            <Col md={6}>
              <Card className="mb-4 shadow-sm">
                <Card.Header>📈 Course Activities</Card.Header>
                <Card.Body>
                  <h6>Progress</h6>
                  <ProgressBar
                    now={courseActivities}
                    label={`${courseActivities}%`}
                  />
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="mb-4 shadow-sm">
                <Card.Header>📅 Notice Board</Card.Header>
                <ListGroup variant="flush">
                  {notices.map((n, idx) => (
                    <ListGroup.Item key={idx}>
                      <b>{n.title}</b>
                      <br />
                      <small>By {n.author}</small>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>
          </Row>

          {/* Student Database */}
          <Card className="mb-4 shadow-sm">
            <Card.Header>👩‍🎓 Student Database</Card.Header>
            <Table hover responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Score</th>
                  <th>Grade</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {studentData.map((s, idx) => (
                  <tr key={idx}>
                    <td>{s.name}</td>
                    <td>{s.score}</td>
                    <td>{s.grade}</td>
                    <td>
                      <span
                        className={`badge bg-${
                          s.status === "Pass" ? "success" : "danger"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default TeacherDashboard;
