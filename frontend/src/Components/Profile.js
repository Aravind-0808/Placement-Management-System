import React, { useState, useEffect } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function ProfileUpdate() {
    const userId = localStorage.getItem("id"); // Get user ID from localStorage
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        password: "",
        resume: null,
        role: "user",
    });

    const [status, setStatus] = useState({ type: "", message: "" });

    useEffect(() => {
        // Fetch user data on component mount
        const fetchUserData = async () => {
            try {
                const response = await fetch(
                    `http://127.0.0.1:5000/api/users/${userId}`
                );
                const data = await response.json();

                if (response.ok) {
                    setFormData({
                        name: data.name,
                        email: data.email,
                        department: data.department,
                        password: "",
                        resume: null,
                        role: "user",
                    });
                } else {
                    setStatus({ type: "error", message: "Failed to fetch user data." });
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
                setStatus({
                    type: "error",
                    message: "Something went wrong. Try again later.",
                });
            }
        };

        if (userId) {
            fetchUserData();
        }
    }, [userId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setFormData((prev) => ({ ...prev, resume: e.target.files[0] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formDataToSend = new FormData();
        formDataToSend.append("name", formData.name);
        formDataToSend.append("email", formData.email);
        formDataToSend.append("department", formData.department);
        formDataToSend.append("password", formData.password);
        if (formData.resume) {
            formDataToSend.append("resume", formData.resume);
        }
        formDataToSend.append("role", "user");

        try {
            const response = await fetch(
                `http://127.0.0.1:5000/api/users/${userId}`,
                {
                    method: "PUT",
                    body: formDataToSend,
                }
            );

            const data = await response.json();

            if (response.ok) {
                setStatus({
                    type: "success",
                    message: "Profile updated successfully!",
                });
            } else {
                setStatus({
                    type: "error",
                    message: data.message || "Failed to update profile.",
                });
            }
        } catch (error) {
            console.error("Error updating profile:", error);
            setStatus({
                type: "error",
                message: "Something went wrong. Try again later.",
            });
        }
    };

    return (
        <Container
            id="main"
            style={{
                marginLeft: "300px",
                marginRight: "auto",
                maxWidth: "1100px",
                marginTop: "90px",
            }}
        >
            <h2
                className="text-center mb-4"
                style={{ color: "#008080", fontWeight: "bold", fontSize: "32px" }}
            >
                Update Profile
            </h2>

            {status.message && (
                <Alert
                    variant={status.type === "success" ? "success" : "danger"}
                    className="text-center"
                >
                    {status.message}
                </Alert>
            )}

            <Form
                onSubmit={handleSubmit}
                style={{ maxWidth: "1000px", margin: "0 auto" }}
            >
                <Form.Group className="mb-3">
                    <Form.Label style={{ fontSize: "18px", fontWeight: "bold" }}>
                        Name
                    </Form.Label>
                    <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={{ fontSize: "18px", padding: "10px" }}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label style={{ fontSize: "18px", fontWeight: "bold" }}>
                        Email
                    </Form.Label>
                    <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{ fontSize: "18px", padding: "10px" }}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label style={{ fontSize: "18px", fontWeight: "bold" }}>
                        Department
                    </Form.Label>
                    <Form.Control
                        type="text"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                        style={{ fontSize: "18px", padding: "10px" }}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label style={{ fontSize: "18px", fontWeight: "bold" }}>
                        Password
                    </Form.Label>
                    <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        style={{ fontSize: "18px", padding: "10px" }}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label style={{ fontSize: "18px", fontWeight: "bold" }}>
                        Resume (PDF only)
                    </Form.Label>
                    <Form.Control
                        type="file"
                        name="resume"
                        onChange={handleFileChange}
                        accept=".pdf"
                        style={{ fontSize: "18px", padding: "10px" }}
                    />
                </Form.Group>

                <div className="text-center">
                    <Button
                        type="submit"
                        variant="primary"
                        style={{
                            fontSize: "18px",
                            padding: "10px 20px",
                            width: "100%",
                            backgroundColor: "#008080",
                        }}
                    >
                        Update Profile
                    </Button>
                </div>
            </Form>
        </Container>
    );
}

export default ProfileUpdate;
