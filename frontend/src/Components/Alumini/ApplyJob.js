import React, { useState, useEffect } from "react";
import { Container, Card, Button, Modal, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function Job() {
  const [jobs, setJobs] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    jobid: "",
    name: "",
    email: "",
    number: "",
    resume: "",
    status: "Applied",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/jobs") // Replace with your actual API URL
      .then((response) => response.json())
      .then((data) => setJobs(data))
      .catch((error) => console.error("Error fetching jobs:", error));
  }, []);

  useEffect(() => {
    const username = localStorage.getItem("name");
    const useremail = localStorage.getItem("email");
    const userresume = localStorage.getItem("resume");

    setFormData((prevFormData) => ({
      ...prevFormData,
      name: username,
      email: useremail,
      resume: userresume,
      number: "",
    }));
  }, []);

  const handleShow = (job, jobId) => {
    const userid = localStorage.getItem("id");
    setSelectedJob(job);
    setFormData((prevFormData) => ({ ...prevFormData, jobid: `${jobId}-${userid}`}));
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:5000/api/Application", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (!response.ok) {
          return response.json().then((data) => {
            throw new Error(data.error || "Failed to submit application");
          });
        }
        return response.json();
      })
      .then((data) => {
        alert("Application submitted successfully");
        handleClose();
      })
      .catch((error) => {
        alert(error.message);
      });
  };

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
      <h2
        className="text-center mb-5"
        style={{ color: "#008080", fontWeight: "bold" }}
      >
        Available Jobs
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          justifyContent: "center",
        }}
      >
        {jobs.map((job) => (
          <Card
            key={job.id}
            className="shadow-sm"
            style={{ borderRadius: "10px", padding: "5px" }}
          >
            <Card.Body>
              <Card.Title
                style={{
                  fontSize: "20px",
                  fontWeight: "bold",
                  color: "#008080",
                }}
                className="text-center"
              >
                {job.title}
              </Card.Title>
              <Card.Text
                style={{ fontSize: "14px", color: "#555", marginTop: "10px" }}
              >
                <strong>Description:</strong> {job.description}
              </Card.Text>
              <Card.Text style={{ fontSize: "14px", color: "#555" }}>
                <strong>Eligibility:</strong> {job.eligibility}
              </Card.Text>
              <Card.Text style={{ fontSize: "14px", color: "#555" }}>
                <strong>Location:</strong> {job.location}
              </Card.Text>
              <Card.Text style={{ fontSize: "14px", color: "#555" }}>
                <strong>Job Type:</strong> {job.type}
              </Card.Text>
              <Card.Text style={{ textAlign: "center" }}>
                <Button
                  variant="primary"
                  style={{
                    backgroundColor: "#008080",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 20px",
                    fontSize: "16px",
                    fontWeight: "500",
                    marginTop: "15px",
                  }}
                  onClick={() => handleShow(job, job._id)}
                >
                  Apply Now
                </Button>
              </Card.Text>
            </Card.Body>
          </Card>
        ))}
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Apply for {selectedJob?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formJobId">
              <Form.Label>Job ID</Form.Label>
              <Form.Control
                type="text"
                name="jobid"
                value={formData.jobid}
                readOnly
              />
            </Form.Group>
            <Form.Group controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                readOnly
              />
            </Form.Group>
            <Form.Group controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                readOnly
              />
            </Form.Group>
            <Form.Group controlId="formPhoneNumber">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="text"
                name="number"
                value={formData.number}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group controlId="formResume">
              <Form.Label>Resume</Form.Label>
              <Form.Control
                type="text"
                name="resume"
                value={formData.resume}
                onChange={handleChange}
                readOnly
              />
            </Form.Group>
            <div>
              <button
                type="button"
                style={{
                  background: "none",
                  color: "blue",
                  textDecoration: "underline",
                  border: "none",
                  padding: "0",
                  cursor: "pointer",
                  margin: "10px",
                }}
                onClick={(e) => {
                  e.preventDefault(); // Prevent default button behavior
                  if (formData.resume) {
                    const pdfWindow = window.open();
                    pdfWindow.document.write(
                      `<iframe width="100%" height="100%" src="data:application/pdf;base64,${formData.resume}"></iframe>`
                    );
                  }
                }}
              >
                View Your Resume
              </button>
            </div>

            <Button
              variant="primary"
              type="submit"
              style={{
                marginTop: "10px",
                backgroundColor: "#008080",
                width: "100%",
              }}
            >
              Submit
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default Job;
