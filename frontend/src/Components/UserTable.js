import React, { useState, useEffect } from "react";
import { Table, Form, Container, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function UserTable() {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetch("http://127.0.0.1:5000/api/users")
            .then((response) => response.json())
            .then((data) => setUsers(data))
            .catch((error) => console.error("Error fetching users:", error));
    }, []);

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            fetch(`http://127.0.0.1:5000/api/users/${id}`, { method: "DELETE" })
                .then(() => setUsers(users.filter((user) => user.id !== id)))
                .then(() => window.location.reload())
                .catch((error) => console.error("Error deleting user:", error));
        }
    };

    const handleDownloadResume = (base64String, filename) => {
        const link = document.createElement("a");
        link.href = `data:application/pdf;base64,${base64String}`;
        link.download = filename;
        link.click();
    };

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
                Admin User Table
            </h2>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <Form.Control
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ maxWidth: "400px", borderColor: "#008080" }}
                />
            </div>
            <Table striped bordered hover responsive className="shadow-sm rounded">
                <thead
                    className="text-center"
                    style={{ backgroundColor: "#008080", color: "white" }}
                >
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.length > 0 ? (
                        filteredUsers.map((user, index) => (
                            <tr key={index}>
                                <td className="text-center">{user.name}</td>
                                <td className="text-center">{user.email}</td>
                                <td className="text-center">{user.department}</td>
                                <td className="text-center">{user.role}</td>
                                <td className="text-center">
                                    <Button
                                        className="text-white"
                                        style={{ backgroundColor: "#008080", borderColor: "#008080",marginRight:"10px" }}
                                        size="sm"
                                        onClick={() => handleDownloadResume(user.resume, `${user.name}_resume.pdf`)}
                                    >
                                        Resume
                                    </Button>
                                    <Button
                                        className="text-white"
                                        style={{ backgroundColor: "#ff4d4d", borderColor: "#ff4d4d" }}
                                        size="sm"
                                        onClick={() => handleDelete(user._id)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center text-danger">
                                No users found
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
        </Container>
    );
}

export default UserTable;
