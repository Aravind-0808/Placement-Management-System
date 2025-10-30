import React, { useState, useEffect } from "react";
import { Table, Form, Container, Button, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const JobTable = () => {
    const [jobs, setJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        eligibility: "",
        location: "",
        type: "",
    });

    // Fetch jobs from API
    useEffect(() => {
        fetch("http://127.0.0.1:5000/api/jobs")
            .then((response) => response.json())
            .then((data) => setJobs(data))
            .catch((error) => console.error("Error fetching jobs:", error));
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingJob
            ? `http://127.0.0.1:5000/api/jobs/${editingJob._id}`
            : "http://127.0.0.1:5000/api/jobs";
        const method = editingJob ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        })
            .then((response) => response.json())
            .then(() => {
                setShowModal(false);
                setEditingJob(null);
                window.location.reload(); // Refresh data
            })
            .catch((error) => console.error("Error saving job:", error));
    };

    // Handle edit button click
    const handleEdit = (job) => {
        setFormData({
            title: job.title,
            description: job.description,
            eligibility: job.eligibility,
            location: job.location,
            type: job.type,
        });
        setEditingJob(job);
        setShowModal(true);
    };

    // Handle delete job
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this job?")) {
            fetch(`http://127.0.0.1:5000/api/jobs/${id}`, { method: "DELETE" })
                .then(() => window.location.reload())
                .catch((error) => console.error("Error deleting job:", error));
        }
    };

    // Handle add button click
    const handleAdd = () => {
        setFormData({
            title: "",
            description: "",
            eligibility: "",
            location: "",
            type: "",
        });
        setEditingJob(null);
        setShowModal(true);
    };

    // Filter jobs based on search term
    const filteredJobs = jobs.filter((job) =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
            <h2
                className="text-center mb-4"
                style={{ color: "#008080", fontWeight: "bold" }}
            >
                Admin Job Table
            </h2>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <Form.Control
                    type="text"
                    placeholder="Search by title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ maxWidth: "400px", borderColor: "#008080" }}
                />
                <Button
                    style={{ backgroundColor: "#008080", borderColor: "#008080" }}
                    onClick={handleAdd}
                >
                    + Add Job
                </Button>
            </div>
            <Table striped bordered hover responsive className="shadow-sm rounded">
                <thead
                    className="text-center"
                    style={{ backgroundColor: "#008080", color: "white" }}
                >
                    <tr>
                        <th>Job ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Eligibility</th>
                        <th>Location</th>
                        <th>Type</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredJobs.length > 0 ? (
                        filteredJobs.map((job, index) => (
                            <tr key={index}>
                                <td style={{maxWidth:"150px"}} className="text-center">{job._id}</td>
                                <td className="text-center">{job.title}</td>
                                <td style={{maxWidth:"300px"}} className="text-center">{job.description}</td>
                                <td style={{maxWidth:"300px"}} className="text-center">{job.eligibility}</td>
                                <td className="text-center">{job.location}</td>
                                <td className="text-center">{job.type}</td>
                                <td className="text-center">
                                    <Button
                                        className="me-2 text-white"
                                        style={{
                                            backgroundColor: "#008080",
                                            borderColor: "#008080",
                                        }}
                                        size="sm"
                                        onClick={() => handleEdit(job)}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        className="text-white"
                                        style={{
                                            backgroundColor: "#ff4d4d",
                                            borderColor: "#ff4d4d",
                                        }}
                                        size="sm"
                                        onClick={() => handleDelete(job._id)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="text-center text-danger">
                                No jobs found
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{editingJob ? "Edit Job" : "Add Job"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Eligibility</Form.Label>
                            <Form.Control
                                type="text"
                                name="eligibility"
                                value={formData.eligibility}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Location</Form.Label>
                            <Form.Control
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Type</Form.Label>
                            <Form.Control
                                type="text"
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Button
                            className="w-100"
                            style={{ backgroundColor: "#008080", borderColor: "#008080" }}
                            type="submit"
                        >
                            {editingJob ? "Update" : "Add"}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default JobTable;
