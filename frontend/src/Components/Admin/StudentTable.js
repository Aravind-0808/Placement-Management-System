import React, { useState, useEffect } from "react";
import { Table, Form, Container, Button, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        department: "",
        company: "",
        package: "",
    });

    // Fetch students from API
    useEffect(() => {
        fetch("http://127.0.0.1:5000/api/list")
            .then((response) => response.json())
            .then((data) => setStudents(data))
            .catch((error) => console.error("Error fetching students:", error));
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingStudent
            ? `http://127.0.0.1:5000/api/list/${editingStudent._id}`
            : "http://127.0.0.1:5000/api/list";
        const method = editingStudent ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        })
            .then((response) => response.json())
            .then(() => {
                setShowModal(false);
                setEditingStudent(null);
                window.location.reload(); // Refresh data
            })
            .catch((error) => console.error("Error saving student:", error));
    };

    // Handle edit button click
    const handleEdit = (student) => {
        setFormData({
            name: student.name,
            department: student.department,
            company: student.company,
            package: student.package,
        });
        setEditingStudent(student);
        setShowModal(true);
    };

    // Handle delete student
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            fetch(`http://127.0.0.1:5000/api/list/${id}`, { method: "DELETE" })
                .then(() => window.location.reload())
                .catch((error) => console.error("Error deleting student:", error));
        }
    };

    // Handle add button click
    const handleAdd = () => {
        setFormData({
            name: "",
            department: "",
            company: "",
            package: "",
        });
        setEditingStudent(null);
        setShowModal(true);
    };

    // Filter students based on search term
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase())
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
                Student List
            </h2>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <Form.Control
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ maxWidth: "400px", borderColor: "#008080" }}
                />
                <Button
                    style={{ backgroundColor: "#008080", borderColor: "#008080" }}
                    onClick={handleAdd}
                >
                    + Add Student
                </Button>
            </div>
            <Table striped bordered hover responsive className="shadow-sm rounded">
                <thead
                    className="text-center"
                    style={{ backgroundColor: "#008080", color: "white" }}
                >
                    <tr>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Company</th>
                        <th>Package</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredStudents.length > 0 ? (
                        filteredStudents.map((student, index) => (
                            <tr key={index}>
                                <td className="text-center">{student.name}</td>
                                <td className="text-center">{student.department}</td>
                                <td className="text-center">{student.company}</td>
                                <td className="text-center">{student.package}</td>
                                <td className="text-center">
                                    <Button
                                        className="me-2 text-white"
                                        style={{
                                            backgroundColor: "#008080",
                                            borderColor: "#008080",
                                        }}
                                        size="sm"
                                        onClick={() => handleEdit(student)}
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
                                        onClick={() => handleDelete(student._id)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center text-danger">
                                No students found
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>
                        {editingStudent ? "Edit Student" : "Add Student"}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Department</Form.Label>
                            <Form.Control
                                type="text"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Company</Form.Label>
                            <Form.Control
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Package</Form.Label>
                            <Form.Control
                                type="text"
                                name="package"
                                value={formData.package}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Button
                            className="w-100"
                            style={{ backgroundColor: "#008080", borderColor: "#008080" }}
                            type="submit"
                        >
                            {editingStudent ? "Update" : "Add"}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default StudentList;
