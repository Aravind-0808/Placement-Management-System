import React, { useState, useEffect } from "react";
import { Container, Card, Button, Modal, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaThumbsUp, FaComment, FaShare, FaEye } from "react-icons/fa";

// Add custom styles
const customStyles = `
  .form-control:focus, .form-select:focus {
    border-color: #008080 !important;
    box-shadow: 0 0 0 0.2rem rgba(0, 128, 128, 0.25) !important;
  }
  
  .form-label {
    font-weight: 600;
    color: #333;
    margin-bottom: 8px;
  }
  
  .modal-content {
    border-radius: 16px !important;
    border: none !important;
  }
  
  .modal-header .btn-close {
    filter: brightness(0) invert(1);
  }
  
  /* Scrollbar styling for comments */
  ::-webkit-scrollbar {
    width: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }
  
  ::-webkit-scrollbar-thumb {
    background: #008080;
    border-radius: 10px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: #006666;
  }
`;

function Job() {
  // Mock data for job posts
  const [jobs, setJobs] = useState([
    {
      _id: "1",
      title: "Senior Software Engineer",
      description: "We are looking for a Senior Software Engineer with 5+ years of experience in React, Node.js, and MongoDB. The ideal candidate should have strong problem-solving skills and experience in building scalable web applications. You will work with a dynamic team to develop innovative solutions for our clients. This is a great opportunity to work on cutting-edge technologies and grow your career in a supportive environment.",
      eligibility: "B.Tech/M.Tech in CS/IT",
      location: "Bangalore, India",
      type: "Full-time",
      company: "Tech Solutions Inc.",
      postedBy: "John Doe",
      postedDate: "2 days ago",
      likes: 24,
      comments: 8,
      shares: 5,
      views: 152,
      commentsList: [
        { id: 1, author: "Sarah Johnson", text: "Great opportunity! Is remote work possible?", timestamp: "1 day ago" },
        { id: 2, author: "Mike Williams", text: "I have 6 years of experience in React and Node.js. How can I apply?", timestamp: "2 days ago" }
      ]
    },
    {
      _id: "2",
      title: "Frontend Developer",
      description: "Join our team as a Frontend Developer! We need someone proficient in React.js, CSS3, and responsive design.",
      eligibility: "Any Graduate with relevant skills",
      location: "Remote",
      type: "Contract",
      company: "Creative Designs Ltd.",
      postedBy: "Jane Smith",
      postedDate: "5 days ago",
      likes: 15,
      comments: 3,
      shares: 2,
      views: 98,
      commentsList: [
        { id: 1, author: "David Lee", text: "What's the hourly rate for this contract position?", timestamp: "3 days ago" }
      ]
    },
    {
      _id: "3",
      title: "Data Scientist",
      description: "Exciting opportunity for a Data Scientist with expertise in Python, Machine Learning, and Data Visualization. Work on real-world problems and make an impact!",
      eligibility: "M.Tech/PhD in Data Science or related field",
      location: "Hyderabad, India",
      type: "Full-time",
      company: "DataMinds Analytics",
      postedBy: "Michael Chen",
      postedDate: "1 week ago",
      likes: 42,
      comments: 12,
      shares: 8,
      views: 234,
      commentsList: [
        { id: 1, author: "Priya Sharma", text: "I have a PhD in Machine Learning. Is visa sponsorship available?", timestamp: "5 days ago" },
        { id: 2, author: "Alex Brown", text: "This sounds perfect! What's the expected salary range?", timestamp: "6 days ago" }
      ]
    }
  ]);

  const [show, setShow] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [expandedPosts, setExpandedPosts] = useState({});
  const [postFormData, setPostFormData] = useState({
    title: "",
    description: "",
    eligibility: "",
    location: "",
    type: "Full-time",
    company: ""
  });
  // Comment modal states
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [selectedJobForComment, setSelectedJobForComment] = useState(null);
  const [commentText, setCommentText] = useState("");
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  // Get unique job types and locations for filter dropdowns
  const jobTypes = Array.from(new Set(jobs.map(j => j.type)));
  const jobLocations = Array.from(new Set(jobs.map(j => j.location)));

  const handleShow = (job) => {
    setSelectedJob(job);
    setPostFormData({
      title: "",
      description: "",
      eligibility: "",
      location: "",
      type: "Full-time",
      company: ""
    });
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPostFormData({ ...postFormData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newPost = {
      _id: String(jobs.length + 1),
      ...postFormData,
      postedBy: localStorage.getItem("name") || "Alumni User",
      postedDate: "Just now",
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      commentsList: []
    };

    setJobs([newPost, ...jobs]);
    alert("Job posted successfully!");
    handleClose();
  };

  const toggleReadMore = (jobId) => {
    setExpandedPosts((prev) => ({
      ...prev,
      [jobId]: !prev[jobId]
    }));
  };

  const handleLike = (jobId) => {
    setJobs(jobs.map(job => 
      job._id === jobId ? { ...job, likes: job.likes + 1 } : job
    ));
  };

  const handleComment = (jobId) => {
    const job = jobs.find(j => j._id === jobId);
    setSelectedJobForComment(job);
    setShowCommentModal(true);
  };

  const handleCloseCommentModal = () => {
    setShowCommentModal(false);
    setCommentText("");
    setSelectedJobForComment(null);
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: selectedJobForComment.commentsList ? selectedJobForComment.commentsList.length + 1 : 1,
      author: localStorage.getItem("name") || "Anonymous User",
      text: commentText,
      timestamp: "Just now"
    };

    setJobs(jobs.map(job => {
      if (job._id === selectedJobForComment._id) {
        const updatedCommentsList = job.commentsList ? [...job.commentsList, newComment] : [newComment];
        return {
          ...job,
          commentsList: updatedCommentsList,
          comments: updatedCommentsList.length
        };
      }
      return job;
    }));

    setCommentText("");
    alert("Comment posted successfully!");
  };

  const handleShare = (jobId) => {
    setJobs(jobs.map(job => 
      job._id === jobId ? { ...job, shares: job.shares + 1 } : job
    ));
    alert("Post shared!");
  };

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + "...";
  };

  // Filter and search jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType ? job.type === filterType : true;
    const matchesLocation = filterLocation ? job.location === filterLocation : true;
    return matchesSearch && matchesType && matchesLocation;
  });

  return (
    <>
      <style>{customStyles}</style>
      <Container
        id="main"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          marginLeft: "300px",
          marginRight: "auto",
          maxWidth: "1100px",
          marginTop: "120px",
          paddingBottom: "80px"
        }}
      >
      <div style={{
        width: "100%",
        maxWidth: "1000px",
        marginBottom: "40px"
      }}>
        <h2
          className="text-center mb-4"
          style={{ 
            color: "#008080", 
            fontWeight: "700",
            fontSize: "36px",
            marginBottom: "30px"
          }}
        >
          Job Opportunities
        </h2>

        {/* Search and Filters */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "10px",
          padding: "25px",
          backgroundColor: "#f8f9fa",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
        }}>
          <input
            type="text"
            placeholder="🔍 Search jobs, companies..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{
              padding: "12px 18px",
              borderRadius: "8px",
              border: "2px solid #e0e0e0",
              minWidth: "250px",
              fontSize: "15px",
              outline: "none",
              transition: "all 0.3s ease",
              backgroundColor: "white"
            }}
            onFocus={(e) => e.target.style.borderColor = "#008080"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
          <select
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
            style={{
              padding: "12px 18px",
              borderRadius: "8px",
              border: "2px solid #e0e0e0",
              minWidth: "160px",
              fontSize: "15px",
              outline: "none",
              backgroundColor: "white",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
            onFocus={(e) => e.target.style.borderColor = "#008080"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          >
            <option value="">All Types</option>
            {jobTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <select
            value={filterLocation}
            onChange={e => setFilterLocation(e.target.value)}
            style={{
              padding: "12px 18px",
              borderRadius: "8px",
              border: "2px solid #e0e0e0",
              minWidth: "180px",
              fontSize: "15px",
              outline: "none",
              backgroundColor: "white",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
            onFocus={(e) => e.target.style.borderColor = "#008080"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          >
            <option value="">All Locations</option>
            {jobLocations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>
        
        {/* Results count */}
        <p style={{ 
          textAlign: "center", 
          color: "#666", 
          fontSize: "14px",
          marginTop: "15px"
        }}>
          Showing {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'}
        </p>
      </div>

      {/* Job Posts Feed - One by One */}
      <div style={{ display: "flex", flexDirection: "column", gap: "25px", width: "100%", alignItems: "center" }}>
        {filteredJobs.length === 0 && (
          <div style={{ 
            textAlign: "center", 
            color: "#888", 
            marginTop: "60px",
            padding: "40px",
            backgroundColor: "#f8f9fa",
            borderRadius: "12px",
            width: "100%",
            maxWidth: "1000px"
          }}>
            <div style={{ fontSize: "48px", marginBottom: "15px" }}>🔍</div>
            <h4 style={{ color: "#666", marginBottom: "10px" }}>No jobs found</h4>
            <p style={{ fontSize: "14px", color: "#999" }}>Try adjusting your search or filters</p>
          </div>
        )}
        {filteredJobs.map((job) => (
          <Card
            key={job._id}
            style={{ 
              borderRadius: "16px", 
              padding: "0", 
              width: "1000px", 
              maxWidth: "100%",
              border: "1px solid #e0e0e0",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease",
              overflow: "hidden"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,128,128,0.15)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <Card.Body style={{ padding: "25px" }}>
              {/* Post Header */}
              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                  <div style={{ 
                    width: "56px", 
                    height: "56px", 
                    borderRadius: "50%", 
                    background: "linear-gradient(135deg, #008080 0%, #006666 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontWeight: "bold",
                    fontSize: "22px",
                    marginRight: "15px",
                    boxShadow: "0 2px 8px rgba(0,128,128,0.3)"
                  }}>
                    {job.postedBy.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: "600", fontSize: "16px", color: "#333" }}>{job.postedBy}</div>
                    <div style={{ fontSize: "13px", color: "#999" }}>{job.postedDate}</div>
                  </div>
                </div>
              </div>

              {/* Job Title */}
              <Card.Title
                style={{
                  fontSize: "26px",
                  fontWeight: "700",
                  color: "#1a1a1a",
                  marginBottom: "12px",
                  lineHeight: "1.3"
                }}
              >
                {job.title}
              </Card.Title>

              {/* Company Info with Badges */}
              <div style={{ 
                display: "flex", 
                flexWrap: "wrap", 
                gap: "10px", 
                marginBottom: "18px",
                alignItems: "center"
              }}>
                <span style={{
                  backgroundColor: "#008080",
                  color: "white",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "600"
                }}>
                  {job.company}
                </span>
                <span style={{
                  backgroundColor: "#f0f0f0",
                  color: "#555",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "500"
                }}>
                  📍 {job.location}
                </span>
                <span style={{
                  backgroundColor: "#e8f5f5",
                  color: "#008080",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "500"
                }}>
                  💼 {job.type}
                </span>
              </div>

              {/* Description with Read More */}
              <Card.Text
                style={{ 
                  fontSize: "15px", 
                  color: "#444", 
                  marginBottom: "15px", 
                  lineHeight: "1.7",
                  textAlign: "justify"
                }}
              >
                {expandedPosts[job._id] 
                  ? job.description 
                  : truncateText(job.description, 150)}
                {job.description.length > 150 && (
                  <span
                    onClick={() => toggleReadMore(job._id)}
                    style={{
                      color: "#008080",
                      cursor: "pointer",
                      fontWeight: "600",
                      marginLeft: "5px",
                      textDecoration: "underline"
                    }}
                  >
                    {expandedPosts[job._id] ? " Show less" : " Read more"}
                  </span>
                )}
              </Card.Text>

              {/* Eligibility Badge */}
              <div style={{ 
                backgroundColor: "#fff8e1", 
                padding: "12px 16px", 
                borderRadius: "10px",
                marginBottom: "18px",
                borderLeft: "4px solid #ffc107"
              }}>
                <span style={{ fontSize: "14px", color: "#666", fontWeight: "600" }}>
                  ✅ Eligibility: 
                </span>
                <span style={{ fontSize: "14px", color: "#333", marginLeft: "8px" }}>
                  {job.eligibility}
                </span>
              </div>

              {/* Divider */}
              <hr style={{ margin: "18px 0", border: "none", borderTop: "1px solid #e8e8e8" }} />

              {/* Engagement Stats */}
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                fontSize: "13px", 
                color: "#888",
                marginBottom: "12px",
                padding: "0 5px"
              }}>
                <span style={{ fontWeight: "500" }}>
                  <span style={{ color: "#008080", fontWeight: "600" }}>{job.likes}</span> likes
                </span>
                <span style={{ fontWeight: "500" }}>
                  <span style={{ color: "#008080", fontWeight: "600" }}>{job.comments}</span> comments • 
                  <span style={{ color: "#008080", fontWeight: "600" }}> {job.shares}</span> shares • 
                  <span style={{ color: "#008080", fontWeight: "600" }}> {job.views}</span> views
                </span>
              </div>

              {/* Divider */}
              <hr style={{ margin: "12px 0", border: "none", borderTop: "1px solid #e8e8e8" }} />

              {/* Action Buttons */}
              <div style={{ 
                display: "flex", 
                justifyContent: "space-around",
                marginTop: "8px",
                gap: "10px"
              }}>
                <Button
                  variant="light"
                  style={{
                    border: "none",
                    backgroundColor: "transparent",
                    color: "#555",
                    fontSize: "15px",
                    fontWeight: "600",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    transition: "all 0.2s ease",
                    flex: 1
                  }}
                  onClick={() => handleLike(job._id)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f0f8f8";
                    e.currentTarget.style.color = "#008080";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "#555";
                  }}
                >
                  <FaThumbsUp /> Like
                </Button>
                <Button
                  variant="light"
                  style={{
                    border: "none",
                    backgroundColor: "transparent",
                    color: "#555",
                    fontSize: "15px",
                    fontWeight: "600",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    transition: "all 0.2s ease",
                    flex: 1
                  }}
                  onClick={() => handleComment(job._id)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f0f8f8";
                    e.currentTarget.style.color = "#008080";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "#555";
                  }}
                >
                  <FaComment /> Comment
                </Button>
                <Button
                  variant="light"
                  style={{
                    border: "none",
                    backgroundColor: "transparent",
                    color: "#555",
                    fontSize: "15px",
                    fontWeight: "600",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    transition: "all 0.2s ease",
                    flex: 1
                  }}
                  onClick={() => handleShare(job._id)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f0f8f8";
                    e.currentTarget.style.color = "#008080";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "#555";
                  }}
                >
                  <FaShare /> Share
                </Button>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Floating Add Button */}
      <Button
        style={{
          position: "fixed",
          bottom: "40px",
          right: "60px",
          width: "70px",
          height: "70px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #008080 0%, #006666 100%)",
          border: "none",
          fontSize: "32px",
          fontWeight: "bold",
          boxShadow: "0 6px 20px rgba(0,128,128,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 1000,
          transition: "all 0.3s ease"
        }}
        onClick={() => handleShow(null)}
        aria-label="Add Job"
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1) rotate(90deg)";
          e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,128,128,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1) rotate(0deg)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,128,128,0.4)";
        }}
      >
        +
      </Button>

      {/* Post Job Modal */}
      <Modal show={show} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton style={{ 
          backgroundColor: "#008080", 
          color: "white",
          borderRadius: "0",
          padding: "20px 25px"
        }}>
          <Modal.Title style={{ fontWeight: "700", fontSize: "24px" }}>
            📝 Post a New Job Opportunity
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: "30px" }}>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formTitle" className="mb-3">
              <Form.Label>Job Title *</Form.Label>
              <Form.Control
                type="text"
                name="title"
                placeholder="e.g., Senior Software Engineer"
                value={postFormData.title}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group controlId="formCompany" className="mb-3">
              <Form.Label>Company Name *</Form.Label>
              <Form.Control
                type="text"
                name="company"
                placeholder="e.g., Tech Solutions Inc."
                value={postFormData.company}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group controlId="formDescription" className="mb-3">
              <Form.Label>Job Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                name="description"
                placeholder="Describe the job role, responsibilities, and requirements..."
                value={postFormData.description}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group controlId="formEligibility" className="mb-3">
              <Form.Label>Eligibility *</Form.Label>
              <Form.Control
                type="text"
                name="eligibility"
                placeholder="e.g., B.Tech/M.Tech in CS/IT"
                value={postFormData.eligibility}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group controlId="formLocation" className="mb-3">
              <Form.Label>Location *</Form.Label>
              <Form.Control
                type="text"
                name="location"
                placeholder="e.g., Bangalore, India or Remote"
                value={postFormData.location}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group controlId="formType" className="mb-3">
              <Form.Label>Job Type *</Form.Label>
              <Form.Select
                name="type"
                value={postFormData.type}
                onChange={handleChange}
                required
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Freelance">Freelance</option>
              </Form.Select>
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              style={{
                marginTop: "20px",
                background: "linear-gradient(135deg, #008080 0%, #006666 100%)",
                border: "none",
                width: "100%",
                padding: "14px",
                fontWeight: "700",
                fontSize: "16px",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,128,128,0.3)",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,128,128,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,128,128,0.3)";
              }}
            >
              🚀 Post Job
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Comment Modal */}
      <Modal show={showCommentModal} onHide={handleCloseCommentModal} size="lg" centered>
        <Modal.Header closeButton style={{ 
          backgroundColor: "#008080", 
          color: "white",
          borderRadius: "0",
          padding: "20px 25px"
        }}>
          <Modal.Title style={{ fontWeight: "700", fontSize: "24px" }}>
            💬 Comments & Discussion
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: "25px" }}>
          {selectedJobForComment && (
            <>
              {/* Job Info */}
              <div style={{ 
                marginBottom: "25px", 
                padding: "18px", 
                background: "linear-gradient(135deg, #e8f5f5 0%, #f0f8f8 100%)", 
                borderRadius: "12px",
                borderLeft: "4px solid #008080"
              }}>
                <h5 style={{ 
                  color: "#008080", 
                  marginBottom: "8px", 
                  fontWeight: "700",
                  fontSize: "18px"
                }}>
                  {selectedJobForComment.title}
                </h5>
                <p style={{ fontSize: "14px", color: "#555", marginBottom: "0", fontWeight: "500" }}>
                  🏢 {selectedJobForComment.company} • 📍 {selectedJobForComment.location}
                </p>
              </div>

              {/* Comments List */}
              <div style={{ 
                maxHeight: "350px", 
                overflowY: "auto", 
                marginBottom: "25px",
                paddingRight: "10px"
              }}>
                {selectedJobForComment.commentsList && selectedJobForComment.commentsList.length > 0 ? (
                  selectedJobForComment.commentsList.map((comment) => (
                    <div key={comment.id} style={{ 
                      marginBottom: "15px", 
                      padding: "16px", 
                      backgroundColor: "#f8f9fa", 
                      borderRadius: "12px",
                      borderLeft: "4px solid #008080",
                      transition: "all 0.2s ease"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#e8f5f5";
                      e.currentTarget.style.transform = "translateX(5px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                    >
                      <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                        <div style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          backgroundColor: "#008080",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                          fontSize: "14px",
                          marginRight: "12px"
                        }}>
                          {comment.author.charAt(0)}
                        </div>
                        <div style={{ flex: 1 }}>
                          <strong style={{ color: "#008080", fontSize: "15px" }}>{comment.author}</strong>
                          <span style={{ fontSize: "12px", color: "#999", marginLeft: "10px" }}>
                            {comment.timestamp}
                          </span>
                        </div>
                      </div>
                      <p style={{ margin: "0 0 0 48px", fontSize: "14px", color: "#333", lineHeight: "1.6" }}>
                        {comment.text}
                      </p>
                    </div>
                  ))
                ) : (
                  <div style={{ 
                    textAlign: "center", 
                    color: "#999", 
                    padding: "40px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "12px"
                  }}>
                    <div style={{ fontSize: "48px", marginBottom: "10px" }}>💭</div>
                    <p style={{ fontStyle: "italic", marginBottom: "0" }}>
                      No comments yet. Be the first to share your thoughts!
                    </p>
                  </div>
                )}
              </div>

              {/* Add Comment Form */}
              <Form onSubmit={handleSubmitComment}>
                <Form.Group controlId="commentText">
                  <Form.Label style={{ fontWeight: "600", color: "#333", marginBottom: "10px" }}>
                    Add Your Comment
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Share your thoughts, questions, or feedback..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    required
                    style={{
                      borderRadius: "8px",
                      border: "2px solid #e0e0e0",
                      padding: "12px",
                      fontSize: "14px",
                      resize: "none"
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#008080"}
                    onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
                  />
                </Form.Group>
                <Button
                  variant="primary"
                  type="submit"
                  style={{
                    marginTop: "15px",
                    background: "linear-gradient(135deg, #008080 0%, #006666 100%)",
                    border: "none",
                    padding: "12px 30px",
                    fontWeight: "700",
                    fontSize: "15px",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,128,128,0.3)",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,128,128,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,128,128,0.3)";
                  }}
                >
                  💬 Post Comment
                </Button>
              </Form>
            </>
          )}
        </Modal.Body>
      </Modal>
      </Container>
    </>
  );
}

export default Job;
