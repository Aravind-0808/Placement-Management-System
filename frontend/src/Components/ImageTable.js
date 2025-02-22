import React, { useState, useEffect } from "react";
import { Table, Form, Container, Button, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function AdminImageTable() {
  const [images, setImages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [formData, setFormData] = useState({
    heading: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/photo")
      .then((response) => response.json())
      .then((data) => setImages(data))
      .catch((error) => console.error("Error fetching photos:", error));
  }, []);

  const filteredImages = images.filter((image) =>
    image.heading.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    formDataToSend.append("heading", formData.heading);
    formDataToSend.append("description", formData.description);
    if (formData.image) {
      formDataToSend.append("image", formData.image);
    }
    const url = editingImage
      ? `http://127.0.0.1:5000/api/photo/${editingImage._id}`
      : "http://127.0.0.1:5000/api/photo";
    const method = editingImage ? "PUT" : "POST";

    fetch(url, { method, body: formDataToSend })
      .then((response) => response.json())
      .then(() => {
        setShowModal(false);
        setEditingImage(null);
        window.location.reload();
      })
      .catch((error) => console.error("Error saving photo:", error));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this image?")) {
      fetch(`http://127.0.0.1:5000/api/photo/${id}`, { method: "DELETE" })
        .then(() => {
          window.location.reload();
        })
        .catch((error) => console.error("Error deleting photo:", error));
    }
  };

  const handleAdd = () => {
    setFormData({ heading: "", description: "", image: "" });
    setEditingImage(null);
    setShowModal(true);
  };

  const handleEdit = (image) => {
    setFormData({ heading: image.heading, description: image.description });
    setEditingImage(image);
    setShowModal(true);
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
        Admin Image Table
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
          + Add Image
        </Button>
      </div>
      <Table striped bordered hover responsive className="shadow-sm rounded">
        <thead
          className="text-center"
          style={{ backgroundColor: "#008080", color: "white" }}
        >
          <tr>
            <th>Image</th>
            <th>Heading</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredImages.length > 0 ? (
            filteredImages.map((image, index) => (
              <tr key={index}>
                <td className="text-center">
                  <img
                    src={`data:image/png;base64,${image.image}`}
                    alt={image.heading}
                    className="rounded shadow-sm"
                    style={{ width: "80px", height: "80px" }}
                  />
                </td>
                <td className="text-center">{image.heading}</td>
                <td className="text-center">{image.description}</td>
                <td className="text-center">
                <Button
                    className="me-2 text-white"
                    style={{ backgroundColor: "#008080", borderColor: "#008080" }}
                    size="sm"
                    onClick={() => handleEdit(image)}
                  >
                    Edit
                  </Button>
                  <Button
                    className="text-white"
                    style={{ backgroundColor: "#ff4d4d", borderColor: "#ff4d4d" }}
                    size="sm"
                    onClick={() => handleDelete(image._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center text-danger">
                No images found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingImage ? "Edit Image" : "Add Image"}</Modal.Title>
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
            <Form.Group className="mb-3">
              <Form.Label>Upload Image</Form.Label>
              <Form.Control type="file" name="image" onChange={handleChange} />
            </Form.Group>
            <Button
              className="w-100"
              style={{ backgroundColor: "#008080", borderColor: "#008080" }}
              type="submit"
            >
              {editingImage ? "Update" : "Add"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default AdminImageTable;
