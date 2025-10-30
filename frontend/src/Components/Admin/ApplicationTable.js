import React, { useState, useEffect } from "react";
import { Table, Form, Container, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../App.css";
import jsPDF from "jspdf";
import "jspdf-autotable";

function ApplicationTable() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/Application")
      .then((response) => response.json())
      .then((data) => setFeedbacks(data))
      .catch((error) => console.error("Error fetching feedbacks:", error));
  }, []);

  const filteredFeedbacks = feedbacks.filter((feedback) =>
    feedback.jobid.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      fetch(`http://127.0.0.1:5000/api/Application/${id}`, { method: "DELETE" })
        .then(() =>
          setFeedbacks(feedbacks.filter((feedback) => feedback._id !== id))
        )
        .catch((error) => console.error("Error deleting application:", error));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    const selectedFeedback = feedbacks.find((feedback) => feedback._id === id);

    if (selectedFeedback) {
      const updatedFeedback = { ...selectedFeedback, status: newStatus };

      fetch(`http://127.0.0.1:5000/api/Application/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFeedback),
      })
        .then((response) => response.json())
        .then((updatedData) => {
          setFeedbacks(
            feedbacks.map((feedback) =>
              feedback._id === id ? updatedData : feedback
            )
          );
        })
        .catch((error) => console.error("Error updating status:", error));
    }
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();

    // Add a title to the PDF
    doc.text("Admin Application Table", 14, 15);

    // Define the columns for the table
    const columns = [
      "Name",
      "Email",
      "Number",
    ];

    // Map the data to the format required by jspdf-autotable
    const data = filteredFeedbacks.map((feedback) => [
      feedback.name,
      feedback.email,
      feedback.number,
    ]);

    // Add the table to the PDF
    doc.autoTable({
      head: [columns],
      body: data,
      startY: 20, // Start the table below the title
    });

    // Save the PDF
    doc.save("applications.pdf");
  };

  return (
    <Container
      id="main"
      style={{
        marginLeft: "300px",
        marginRight: "auto",
        maxWidth: "1150px",
        marginTop: "100px",
        height: "auto",
      }}
    >
      <h2
        className="text-center mb-4"
        style={{ color: "#008080", fontWeight: "bold" }}
      >
        Admin Application Table
      </h2>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <Form.Control
          type="text"
          placeholder="Search by Job ID"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            maxWidth: "400px",
            borderColor: "#008080",
          }}
        />
        <Button
          variant="primary"
          onClick={handleExportPDF}
          style={{ marginLeft: "10px", backgroundColor: "#008080", borderColor: "#008080" }}
        >
          Export as PDF
        </Button>
      </div>
      <Table striped bordered hover responsive className="shadow-sm rounded">
        <thead
          className="text-center"
          style={{
            backgroundColor: "#008080",
            color: "white",
            overflow: "visible",
            height: "auto",
          }}
        >
          <tr>
            <th>Job Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Number</th>
            <th>Resume</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody style={{ height: "auto" }}>
          {filteredFeedbacks.length > 0 ? (
            filteredFeedbacks.map((feedback) => (
              <tr key={feedback._id}>
                <td style={{maxWidth:"300px"}} className="text-center">{feedback.jobid}</td>
                <td className="text-center">{feedback.name}</td>
                <td className="text-center">{feedback.email}</td>
                <td className="text-center">{feedback.number}</td>
                <td className="text-center">
                  <Button
                    variant="link"
                    onClick={() => {
                      const pdfWindow = window.open();
                      pdfWindow.document.write(
                        `<iframe src="data:application/pdf;base64,${feedback.resume}" width="100%" height="100%"></iframe>`
                      );
                    }}
                  >
                    View Resume
                  </Button>
                </td>

                <td className="text-center">
                  <Form.Control
                    as="select"
                    size="sm"
                    value={feedback.status}
                    onChange={(e) =>
                      handleStatusChange(feedback._id, e.target.value)
                    }
                    style={{ maxWidth: "300px", textAlign: "center" }}
                  >
                    <option value="received and is under review.">
                      Received and is under review.
                    </option>
                    <option value="sent to the HR team.">
                      Sent to the HR team.
                    </option>
                    <option value="scheduled for an interview.">
                      Scheduled for an interview.
                    </option>
                    <option value="approved. Congratulations!">
                      Approved. Congratulations!
                    </option>
                  </Form.Control>
                </td>

                <td className="text-center">
                  <Button
                    className="text-white"
                    style={{
                      backgroundColor: "#ff4d4d",
                      borderColor: "#ff4d4d",
                    }}
                    size="sm"
                    onClick={() => handleDelete(feedback._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center text-danger">
                No applications found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}

export default ApplicationTable;