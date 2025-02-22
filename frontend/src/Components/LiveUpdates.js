import React from "react";
import { Container, Card } from "react-bootstrap";
import { AiFillNotification } from "react-icons/ai";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";


function LiveUpdates() {
  const [updates, setUpdates] = useState([]);

   useEffect(() => {
    fetch("http://127.0.0.1:5000/api/updates") // Replace with your actual API URL
      .then((response) => response.json())
      .then((data) => setUpdates(data))
      .catch((error) => console.error("Error fetching jobs:", error));
  }, []);

  return (
    <Container
      id="live-updates"
      style={{ marginLeft: "300px", marginRight: "auto", maxWidth: "1100px", marginTop: "100px" }}
    >
      <h2 className="text-center mb-5" style={{ color: "#008080", fontWeight: "bold" }}>
        Live Updates
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          justifyContent: "center",
        }}
      >
        {updates.map((update) => (
          <Card key={update.id} className="shadow-sm" style={{ borderRadius: "10px", textAlign: "center" }}>
            <div style={{ fontSize: "60px", color: "#008080", paddingTop: "20px" }}>
              <AiFillNotification />
            </div>
            <Card.Body>
              <Card.Title style={{ fontSize: "18px", fontWeight: "bold" }}>
                {update.heading}
              </Card.Title>
              <Card.Text style={{ fontSize: "14px", color: "#555", padding: "15px" }}>
                {update.description}
              </Card.Text>
            </Card.Body>
          </Card>
        ))}
      </div>
    </Container>
  );
}

export default LiveUpdates;
