import React from "react";
import { Container, Card, Button, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { FaLaptopCode, FaBookReader } from "react-icons/fa"; // Icons for IT and Non-IT

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <Container
      id="main"
      style={{
        marginLeft: "300px",
        marginRight: "auto",
        maxWidth: "1150px",
        marginTop: "100px",
      }}
    >
      {/* Page Heading */}
      <h1 className="text-center mb-4" style={{ color: "#008080", fontWeight: "bold" }}>
        Welcome to the Student Test Portal
      </h1>

      {/* Page Description */}
      <p className="text-center mb-5" style={{ fontSize: "18px" }}>
        Choose the appropriate test based on your field of study. IT students will have
        an additional coding section, while non-IT students will focus on aptitude and
        verbal reasoning.
      </p>

      <Row className="justify-content-center">
        {/* Card for IT Students */}
        <Col md={6} className="mb-4">
          <Card
            className="text-center"
            style={{
              height: "100%",
              borderRadius: "12px",
              padding: "20px",
              transition: "transform 0.3s ease-in-out",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <Card.Body>
              {/* Icon for IT Students */}
              <FaLaptopCode size={60} style={{ color: "#008080", marginBottom: "20px" }} />
              <Card.Title style={{ color: "#008080", fontWeight: "bold", fontSize: "24px" }}>
                IT Student Test
              </Card.Title>
              <Card.Text style={{ fontSize: "16px" }}>
                This test is designed for IT students and includes:
              </Card.Text>
              <ul
                style={{
                  listStyleType: "none",
                  padding: 0,
                  textAlign: "center",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                <li>1.Aptitude Questions</li>
                <li>2.Verbal Reasoning Questions</li>
                <li>3.Coding Questions</li>
              </ul>
              <Button
                variant="primary"
                onClick={() => navigate("/test-1")}
                style={{
                  backgroundColor: "#008080",
                  borderColor: "#008080",
                  padding: "10px 30px",
                  fontSize: "18px",
                  fontWeight: "bold",
                  marginTop: "15px",
                  borderRadius: "8px",
                }}
              >
                Start IT Test
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Card for Non-IT Students */}
        <Col md={6} className="mb-4">
          <Card
            className="text-center"
            style={{
              height: "100%",
              borderRadius: "12px",
              padding: "20px",
              transition: "transform 0.3s ease-in-out",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <Card.Body>
              {/* Icon for Non-IT Students */}
              <FaBookReader size={60} style={{ color: "#008080", marginBottom: "20px" }} />
              <Card.Title style={{ color: "#008080", fontWeight: "bold", fontSize: "24px" }}>
                Non-IT Student Test
              </Card.Title>
              <Card.Text style={{ fontSize: "16px" }}>
                This test is designed for non-IT students and includes:
              </Card.Text>
              <ul
                style={{
                  listStyleType: "none",
                  padding: 0,
                  textAlign: "center",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                <li>1.Aptitude Questions</li>
                <li>2.Verbal Reasoning Questions</li>
              </ul>
              <Button
                variant="primary"
                onClick={() => navigate("/test-2")}
                style={{
                  backgroundColor: "#008080",
                  borderColor: "#008080",
                  padding: "10px 30px",
                  fontSize: "18px",
                  fontWeight: "bold",
                  marginTop: "15px",
                  borderRadius: "8px",
                }}
              >
                Start Non-IT Test
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LandingPage;
