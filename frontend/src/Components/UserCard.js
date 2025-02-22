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
  FaBook,
  FaDownload,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

function PlacementHome() {
  const navigate = useNavigate();
  const resume = localStorage.getItem("resume");

  return (
    <div
      className="mt-4"
      style={{ marginLeft: "280px", maxWidth: "80%" }}
      id="main"
    >
      <h2
        className="text-center mb-4"
        style={{ color: "#4B0082", fontWeight: "bold" }}
      >
        Placement Home
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
        }}
      >
        {/* Card 1: Apply for the Job */}
        <Card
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
              <FaBriefcase size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Apply for the Job
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              Browse and apply for the latest job openings tailored for you.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => navigate("/apply-job")}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Apply Now
          </Button>
        </Card>

        {/* Card 2: Track My Application */}
        <Card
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
              <FaClipboardList size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Track My Application
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              Check the status of your job applications in real-time.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => navigate("/track-application")}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Track Status
          </Button>
        </Card>

        {/* Card 3: Take Mock Test */}
        <Card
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
              <FaChartLine size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Take Mock Test
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              Practice with mock tests to improve your placement readiness.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => navigate("/mock-test")}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Start Test
          </Button>
        </Card>

        {/* Card 4: Live Updates */}
        <Card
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
              <FaBell size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Live Updates
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              Stay updated with the latest announcements and notifications.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => navigate("/live-updates")}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            View Updates
          </Button>
        </Card>

        {/* Card 5: Placed Students List */}
        <Card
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
              <FaUserGraduate size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Placed Students List
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              View the list of students who have been successfully placed.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => navigate("/placed-students")}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            View List
          </Button>
        </Card>

        {/* Card 6: Photo Gallery */}
        <Card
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
              <FaCamera size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Photo Gallery
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              Explore our photo gallery showcasing various events and moments.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => navigate("/photo-gallery")}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            View Gallery
          </Button>
        </Card>

        {/* Card 7: Update Profile */}
        <Card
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
              <FaBook size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Update Profile
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              Keep your profile up-to-date with the latest information.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => navigate("/update-profile")}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Update Now
          </Button>
        </Card>

        {/* Card 8: Download Resume */}
        <Card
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
              <FaDownload size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Download Resume
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              Download your resume in various formats.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => {
              const pdfWindow = window.open();
              pdfWindow.document.write(
                `<iframe src="data:application/pdf;base64,${resume}" width="100%" height="100%"></iframe>`
              );
            }}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Download
          </Button>
        </Card>

        {/* Card 9: Feedback */}
        <Card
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
              <FaCommentDots size={40} />
            </div>
            <Card.Title style={{ fontSize: "22px", fontWeight: "bold" }}>
              Feedback
            </Card.Title>
            <Card.Text
              style={{ fontSize: "16px", color: "#333", margin: "15px 0" }}
            >
              Share your feedback to help us improve our services.
            </Card.Text>
          </Card.Body>
          <Button
            variant="primary"
            onClick={() => navigate("/feedback")}
            style={{
              backgroundColor: "#008080",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Give Feedback
          </Button>
        </Card>
      </div>
    </div>
  );
}

export default PlacementHome;
