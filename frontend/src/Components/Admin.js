import React from "react";
import { Card, Button } from "react-bootstrap";
import {
  FaBriefcase,
  FaClipboardList,
  FaChartLine,
  FaBell,
  FaUserGraduate,
  FaCommentDots,
  FaCamera,
  FaSignOutAlt,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  // Sections for Placement Home
const sections = [
    {
        id: 1,
        icon: <FaBriefcase size={40} />,
        title: "Manage Jobs",
        description: "Oversee job postings and manage job applications.",
        buttonText: "Manage Jobs",
        path: "/admin/job",
    },
    {
        id: 2,
        icon: <FaClipboardList size={40} />,
        title: "Manage Applications",
        description: "Review and process job applications from candidates.",
        buttonText: "Manage Applications",
        path: "/admin/application",
    },
    {
        id: 3,
        icon: <FaChartLine size={40} />,
        title: "User Management",
        description: "Manage user accounts and their roles.",
        buttonText: "Manage Users",
        path: "/admin/users",
    },
    {
        id: 4,
        icon: <FaBell size={40} />,
        title: "Updates",
        description: "Post and manage updates and notifications.",
        buttonText: "Manage Updates",
        path: "/admin/updates",
    },
    {
        id: 5,
        icon: <FaUserGraduate size={40} />,
        title: "Placed Students",
        description: "View and manage the list of placed students.",
        buttonText: "View Placed Students",
        path: "/admin/students",
    },
    {
        id: 6,
        icon: <FaCamera size={40} />,
        title: "Photo Gallery",
        description: "Manage the photo gallery and upload new images.",
        buttonText: "Manage Gallery",
        path: "/admin/photo",
    },
    {
        id: 7,
        icon: <FaCommentDots size={40} />,
        title: "Feedback",
        description: "Review and respond to feedback from users.",
        buttonText: "Manage Feedback",
        path: "/admin/feedback",
    },
    {
        id: 8,
        icon: <FaClipboardList size={40} />,
        title: "Track Applications",
        description: "Review and track job applications from candidates.",
        buttonText: "Track Applications",
        path: "/admin/tracker",
    },
    {
        id: 9,
        icon: <FaSignOutAlt size={40} />,
        title: "Logout",
        description: "Logout from the admin panel.",
        buttonText: "Logout",
        path: "/",
    },
  
];

  return (
    <div className="mt-4" style={{ marginLeft: "280px", maxWidth: "80%" }} id="main">
      <h2 className="text-center mb-4" style={{ color: "#4B0082", fontWeight: "bold" }}>
        Placement Home
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
        }}
      >
        {sections.map((section) => (
          <Card
            key={section.id}
            style={{
              borderRadius: "15px",
              textAlign: "center",
              padding: "25px",
              minHeight: "250px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Card.Body>
              <div style={{ color: "#008080", marginBottom: "20px" }}>
                {section.icon}
              </div>
              <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
                {section.title}
              </Card.Title>
              <Card.Text style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}>
                {section.description}
              </Card.Text>
            </Card.Body>
            <Button
              variant="primary"
              onClick={() => navigate(section.path)}
              style={{
                backgroundColor: "#008080",
                border: "none",
                borderRadius: "10px",
                padding: "10px 20px",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              {section.buttonText}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Admin;