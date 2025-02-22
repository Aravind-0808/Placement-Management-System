import React, { useState, useEffect } from "react";
import { Table, Form, Container, Button, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const UpdatesTable = () => {
    const [updates, setUpdates] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingUpdate, setEditingUpdate] = useState(null);
    const [formData, setFormData] = useState({
        heading: "",
        description: "",
    });

    // Fetch updates from API
    useEffect(() => {
        fetch("http://127.0.0.1:5000/api/updates")
            .then((response) => response.json())
            .then((data) => setUpdates(data))
            .catch((error) => console.error("Error fetching updates:", error));
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingUpdate
            ? `http://127.0.0.1:5000/api/updates/${editingUpdate._id}`
            : "http://127.0.0.1:5000/api/updates";
        const method = editingUpdate ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        })
            .then((response) => response.json())
            .then(() => {
                setShowModal(false);
                setEditingUpdate(null);
                window.location.reload(); // Refresh data
            })
            .catch((error) => console.error("Error saving update:", error));
    };

    // Handle edit button click
    const handleEdit = (update) => {
        setFormData({
            heading: update.heading,
            description: update.description,
        });
        setEditingUpdate(update);
        setShowModal(true);
    };

    // Handle delete update
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this update?")) {
            fetch(`http://127.0.0.1:5000/api/updates/${id}`, { method: "DELETE" })
                .then(() => window.location.reload())
                .catch((error) => console.error("Error deleting update:", error));
        }
    };

    // Handle add button click
    const handleAdd = () => {
        setFormData({
            heading: "",
            description: "",
        });
        setEditingUpdate(null);
        setShowModal(true);
    };

    // Filter updates based on search term
    const filteredUpdates = updates.filter((update) =>
        update.heading.toLowerCase().includes(searchTerm.toLowerCase())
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
                Admin Updates Table
            </h2>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <Form.Control
                    type="text"
                    placeholder="Search by heading..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ maxWidth: "400px", borderColor: "#008080" }}
                />
                <Button
                    style={{ backgroundColor: "#008080", borderColor: "#008080" }}
                    onClick={handleAdd}
                >
                    + Add Update
                </Button>
            </div>
            <Table striped bordered hover responsive className="shadow-sm rounded">
                <thead
                    className="text-center"
                    style={{ backgroundColor: "#008080", color: "white" }}
                >
                    <tr>
                        <th>Heading</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUpdates.length > 0 ? (
                        filteredUpdates.map((update, index) => (
                            <tr key={index}>
                                <td className="text-center">{update.heading}</td>
                                <td style={{maxWidth:"300px"}} className="text-center">{update.description}</td>
                                <td className="text-center">
                                    <Button
                                        className="me-2 text-white"
                                        style={{
                                            backgroundColor: "#008080",
                                            borderColor: "#008080",
                                        }}
                                        size="sm"
                                        onClick={() => handleEdit(update)}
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
                                        onClick={() => handleDelete(update._id)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" className="text-center text-danger">
                                No updates found
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{editingUpdate ? "Edit Update" : "Add Update"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Heading</Form.Label>
                            <Form.Control
                                type="text"
                                name="heading"
                                value={formData.heading}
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
                        <Button
                            className="w-100"
                            style={{ backgroundColor: "#008080", borderColor: "#008080" }}
                            type="submit"
                        >
                            {editingUpdate ? "Update" : "Add"}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default UpdatesTable;
