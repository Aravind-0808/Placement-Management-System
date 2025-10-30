import React, { useEffect, useState } from "react";
import { Container, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function Photo() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/photo") // Replace with your actual API URL
      .then((response) => response.json())
      .then((data) => setPhotos(data))
      .catch((error) => console.error("Error fetching photos:", error));
  }, []);

  return (
    <Container
      id="main"
      style={{
        marginLeft: "300px",
        marginRight: "auto",
        maxWidth: "1100px",
        marginTop: "100px",
      }}
    >
      <h2 className="text-center mb-5" style={{ color: "#008080", fontWeight: "bold" }}>
        Placement Photo Gallery
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          justifyContent: "center",
        }}
      >
        {photos.length > 0 ? (
          photos.map((event) => (
            <Card
              key={event.id}
              className="shadow-sm"
              style={{ borderRadius: "10px", textAlign: "center" }}
            >
              <Card.Img
                variant="top"a
                src={`data:image/jpeg;base64,${event.image}`} // Ensure correct Base64 format
                alt={event.title}
                style={{
                  height: "180px",
                  objectFit: "cover",
                  borderTopLeftRadius: "10px",
                  borderTopRightRadius: "10px",
                }}
              />
              <Card.Body>
                <Card.Title style={{ fontSize: "18px", fontWeight: "bold" }}>
                  {event.heading}
                </Card.Title>
                <Card.Text style={{ fontSize: "14px", color: "#555", padding: "15px" }}>
                  {event.description}
                </Card.Text>
              </Card.Body>
            </Card>
          ))
        ) : (
          <h5 className="text-center" style={{ color: "#666" }}>No photos available</h5>
        )}
      </div>
    </Container>
  );
}

export default Photo;
