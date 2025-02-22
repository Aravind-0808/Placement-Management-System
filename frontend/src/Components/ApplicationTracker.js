import React, { useState } from "react";
import { Container, Button, Form, Spinner, Card } from "react-bootstrap";
import { FaMapMarkerAlt } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

function ApplicationTracker() {
  const [applicationId, setApplicationId] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const statuses = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/Application/${applicationId}`);
      const data = await response.json();
      setStatusMessage(data.status);
    } catch (error) {
      console.error("Error fetching status:", error);
      setStatusMessage("Error fetching status");
    } finally {
      setLoading(false);
    }
  };

  const handleTrack = () => {
    if (!applicationId.trim()) {
      alert("Please enter your application ID");
      return;
    }

    setLoading(true);
    setStatusMessage("");
    statuses();
  };

  return (
    <Container
      id="main"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        minHeight: "80vh",
        marginLeft: "150px",
        marginTop: "100px",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "800px",
          borderRadius: "15px",
          border: "none",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <FaMapMarkerAlt size={80} color="#008080" className="mb-5" />
        </div>
        <h2
          className="mb-4 fw-bold text-center"
          style={{ color: "#008080", fontSize: "2.5rem" }}
        >
          Welcome to Application Tracker
        </h2>

        <p className="text-center mb-4" style={{ color: "#6c757d" }}>
          Track the status of your job application in real-time. Simply enter
          your application ID below, and we'll provide you with the latest
          updates on your application process.
        </p>

        <div className="p-4 rounded" style={{ backgroundColor: "#ffffff" }}>
          <h3 className="mb-3 text-center" style={{ color: "#008080" }}>
            Track Your Application
          </h3>
          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              placeholder="Enter Application ID"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
              style={{ borderRadius: "8px", padding: "12px" }}
            />
          </Form.Group>
          <Button
            variant="primary"
            className="w-100"
            onClick={handleTrack}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "12px",
              fontSize: "1.1rem",
              fontWeight: "bold",
            }}
          >
            Track My Application
          </Button>

          {loading && (
            <div className="mt-4 text-center">
              <Spinner animation="border" variant="primary" />
              <p className="mt-2 text-secondary">
                Searching for your application...
              </p>
            </div>
          )}

          {statusMessage && (
            <div
              className="mt-4 p-3 text-center rounded"
              style={{ backgroundColor: "#d4edda", color: "#155724" }}
            >
              <p className="mb-0">{statusMessage}</p>
            </div>
          )}
        </div>
      </Card>
    </Container>
  );
}

export default ApplicationTracker;
