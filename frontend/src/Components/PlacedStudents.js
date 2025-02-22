import React, { useState } from "react";
import { Container, Table, Form, InputGroup, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";

function PlacedStudents() {
  const [students, setStudents] = useState([]);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/list") // Replace with your actual API URL
      .then((response) => response.json())
      .then((data) => setStudents(data))
      .catch((error) => console.error("Error fetching jobs:", error));
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container id="placed-students" style={{ marginLeft: "300px", marginRight: "auto", maxWidth: "1100px", marginTop: "120px" }}>
      <h2 className="text-center mb-5" style={{ color: "#008080", fontWeight: "bold", fontSize: "32px" }}>
        Placed Students List
      </h2>
      <InputGroup className="mb-4" style={{ maxWidth: "500px", margin: "0 auto" }}>
        <Form.Control
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ fontSize: "18px", padding: "10px" }}
        />
        <Button style={{ fontSize: "18px", padding: "10px 20px",backgroundColor:"#008080" }}>Search</Button>
      </InputGroup>
      <Table striped bordered hover style={{ fontSize: "20px", textAlign: "center" }}>
        <thead>
          <tr>
            <th style={{ padding: "15px" }}>Sl No</th>
            <th style={{ padding: "15px" }}>Name</th>
            <th style={{ padding: "15px" }}>Department</th>
            <th style={{ padding: "15px" }}>Company Name</th>
            <th style={{ padding: "15px" }}>Package</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student, index) => (
            <tr key={student.id}>
              <td style={{ padding: "15px" }}>{index + 1}</td>
              <td style={{ padding: "15px" }}>{student.name}</td>
              <td style={{ padding: "15px" }}>{student.department}</td>
              <td style={{ padding: "15px" }}>{student.company}</td>
              <td style={{ padding: "15px" }}>{student.package}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default PlacedStudents;
