import React from "react";
import { Container, Card, Button, Modal, Form } from "react-bootstrap";
import { AiFillNotification } from "react-icons/ai";
import { FaThumbsUp, FaComment, FaShare, FaBell } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";

// Add custom styles
const customStyles = `
  .update-card {
    transition: all 0.3s ease;
  }
  
  .update-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,128,128,0.15) !important;
  }
  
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

function LiveUpdates() {
  const [updates, setUpdates] = useState([]);
  const [expandedPosts, setExpandedPosts] = useState({});
  const [show, setShow] = useState(false);
  const [updateFormData, setUpdateFormData] = useState({
    heading: "",
    description: ""
  });
  // Comment modal states
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [selectedUpdateForComment, setSelectedUpdateForComment] = useState(null);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/updates") // Replace with your actual API URL
      .then((response) => response.json())
      .then((data) => {
        // Add engagement stats to updates
        const updatesWithStats = data.map(update => ({
          ...update,
          likes: Math.floor(Math.random() * 50),
          comments: Math.floor(Math.random() * 20),
          shares: Math.floor(Math.random() * 15),
          views: Math.floor(Math.random() * 200) + 50,
          postedBy: "Placement Cell",
          postedDate: new Date(update.created_at || Date.now()).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
          }),
          commentsList: [
            { id: 1, author: "Student User", text: "Thanks for the update!", timestamp: "2 hours ago" }
          ]
        }));
        setUpdates(updatesWithStats);
      })
      .catch((error) => console.error("Error fetching updates:", error));
  }, []);

  const toggleReadMore = (updateId) => {
    setExpandedPosts((prev) => ({
      ...prev,
      [updateId]: !prev[updateId]
    }));
  };

  const handleLike = (updateId) => {
    setUpdates(updates.map(update => 
      update.id === updateId ? { ...update, likes: update.likes + 1 } : update
    ));
  };

  const handleComment = (updateId) => {
    const update = updates.find(u => u.id === updateId);
    setSelectedUpdateForComment(update);
    setShowCommentModal(true);
  };

  const handleCloseCommentModal = () => {
    setShowCommentModal(false);
    setCommentText("");
    setSelectedUpdateForComment(null);
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: selectedUpdateForComment.commentsList ? selectedUpdateForComment.commentsList.length + 1 : 1,
      author: localStorage.getItem("name") || "Anonymous User",
      text: commentText,
      timestamp: "Just now"
    };

    setUpdates(updates.map(update => {
      if (update.id === selectedUpdateForComment.id) {
        const updatedCommentsList = update.commentsList ? [...update.commentsList, newComment] : [newComment];
        return {
          ...update,
          commentsList: updatedCommentsList,
          comments: updatedCommentsList.length
        };
      }
      return update;
    }));

    setCommentText("");
    alert("Comment posted successfully!");
  };

  const handleShare = (updateId) => {
    setUpdates(updates.map(update => 
      update.id === updateId ? { ...update, shares: update.shares + 1 } : update
    ));
    alert("Update shared!");
  };

  const truncateText = (text, maxLength) => {
    if (!text || text.length <= maxLength) return text;
    return text.substr(0, maxLength) + "...";
  };

  const handleShow = () => {
    setUpdateFormData({
      heading: "",
      description: ""
    });
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateFormData({ ...updateFormData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newUpdate = {
      id: updates.length + 1,
      ...updateFormData,
      postedBy: "Placement Cell",
      postedDate: new Date().toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      }),
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      commentsList: []
    };

    setUpdates([newUpdate, ...updates]);
    alert("Update posted successfully!");
    handleClose();
  };

  return (
    <>
      <style>{customStyles}</style>
      <Container
        id="live-updates"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          marginLeft: "350px",
          marginRight: "auto",
          maxWidth: "1100px",
          marginTop: "80px",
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
              marginBottom: "20px"
            }}
          >
            📢 Live Updates
          </h2>
          <p style={{ 
            textAlign: "center", 
            color: "#666", 
            fontSize: "16px",
            marginBottom: "30px"
          }}>
            Stay informed with the latest announcements and notifications
          </p>
        </div>

        {/* Updates Feed */}
        <div style={{ 
          display: "flex", 
          flexDirection: "column", 
          gap: "25px", 
          width: "100%", 
          alignItems: "center" 
        }}>
          {updates.length === 0 ? (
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
              <div style={{ fontSize: "48px", marginBottom: "15px" }}>📭</div>
              <h4 style={{ color: "#666", marginBottom: "10px" }}>No updates available</h4>
              <p style={{ fontSize: "14px", color: "#999" }}>Check back later for new announcements</p>
            </div>
          ) : (
            updates.map((update) => (
              <Card
                key={update.id}
                className="update-card"
                style={{ 
                  borderRadius: "16px", 
                  padding: "0", 
                  width: "1000px", 
                  maxWidth: "100%",
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  overflow: "hidden"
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
                        fontSize: "24px",
                        marginRight: "15px",
                        boxShadow: "0 2px 8px rgba(0,128,128,0.3)"
                      }}>
                        <FaBell />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: "600", fontSize: "16px", color: "#333" }}>
                          {update.postedBy || "Placement Cell"}
                        </div>
                        <div style={{ fontSize: "13px", color: "#999" }}>
                          {update.postedDate || "Recent"}
                        </div>
                      </div>
                      <div style={{
                        backgroundColor: "#fff3cd",
                        color: "#856404",
                        padding: "6px 14px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600",
                        display: "flex",
                        alignItems: "center",
                        gap: "5px"
                      }}>
                        <FaBell style={{ fontSize: "10px" }} />
                        Important
                      </div>
                    </div>
                  </div>

                  {/* Update Title */}
                  <Card.Title
                    style={{
                      fontSize: "26px",
                      fontWeight: "700",
                      color: "#1a1a1a",
                      marginBottom: "15px",
                      lineHeight: "1.3"
                    }}
                  >
                    {update.heading}
                  </Card.Title>

                  {/* Update Description */}
                  <Card.Text
                    style={{ 
                      fontSize: "15px", 
                      color: "#444", 
                      marginBottom: "18px", 
                      lineHeight: "1.7",
                      textAlign: "justify"
                    }}
                  >
                    {expandedPosts[update.id] 
                      ? update.description 
                      : truncateText(update.description, 200)}
                    {update.description && update.description.length > 200 && (
                      <span
                        onClick={() => toggleReadMore(update.id)}
                        style={{
                          color: "#008080",
                          cursor: "pointer",
                          fontWeight: "600",
                          marginLeft: "5px",
                          textDecoration: "underline"
                        }}
                      >
                        {expandedPosts[update.id] ? " Show less" : " Read more"}
                      </span>
                    )}
                  </Card.Text>

                  {/* Divider */}
                  <hr style={{ margin: "18px 0", border: "none", borderTop: "1px solid #e8e8e8" }} />

                  {/* Engagement Stats */}
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    fontSize: "13px", 
                    color: "#666",
                    paddingBottom: "12px"
                  }}>
                    <span style={{ fontWeight: "500", color: "#008080", cursor: "pointer" }}>
                      {update.likes || 0} likes
                    </span>
                    <span style={{ fontWeight: "500", color: "#666" }}>
                      {update.comments || 0} comments • {update.shares || 0} shares • {update.views || 0} views
                    </span>
                  </div>

                  {/* Divider */}
                  <hr style={{ margin: "0 0 8px 0", border: "none", borderTop: "1px solid #e8e8e8" }} />

                  {/* Action Buttons */}
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-around",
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
                      onClick={() => handleLike(update.id)}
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
                      onClick={() => handleComment(update.id)}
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
                      onClick={() => handleShare(update.id)}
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
            ))
          )}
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
          onClick={handleShow}
          aria-label="Add Update"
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

        {/* Post Update Modal */}
        <Modal show={show} onHide={handleClose} size="lg" centered>
          <Modal.Header closeButton style={{ 
            backgroundColor: "#008080", 
            color: "white",
            borderRadius: "0",
            padding: "20px 25px"
          }}>
            <Modal.Title style={{ fontWeight: "700", fontSize: "24px" }}>
              📢 Post New Update
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ padding: "30px" }}>
            <Form onSubmit={handleSubmit}>
              <Form.Group controlId="formHeading" className="mb-3">
                <Form.Label style={{ fontWeight: "600", color: "#333" }}>
                  Update Title *
                </Form.Label>
                <Form.Control
                  type="text"
                  name="heading"
                  placeholder="e.g., Placement Drive Announcement"
                  value={updateFormData.heading}
                  onChange={handleChange}
                  required
                  style={{
                    borderRadius: "8px",
                    border: "2px solid #e0e0e0",
                    padding: "12px"
                  }}
                />
              </Form.Group>

              <Form.Group controlId="formDescription" className="mb-3">
                <Form.Label style={{ fontWeight: "600", color: "#333" }}>
                  Description *
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={6}
                  name="description"
                  placeholder="Describe the update in detail..."
                  value={updateFormData.description}
                  onChange={handleChange}
                  required
                  style={{
                    borderRadius: "8px",
                    border: "2px solid #e0e0e0",
                    padding: "12px",
                    resize: "vertical"
                  }}
                />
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
                🚀 Post Update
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
            {selectedUpdateForComment && (
              <>
                {/* Update Info */}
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
                    {selectedUpdateForComment.heading}
                  </h5>
                  <p style={{ fontSize: "14px", color: "#555", marginBottom: "0", fontWeight: "500" }}>
                    📢 Posted by {selectedUpdateForComment.postedBy} • {selectedUpdateForComment.postedDate}
                  </p>
                </div>

                {/* Comments List */}
                <div style={{ 
                  maxHeight: "350px", 
                  overflowY: "auto", 
                  marginBottom: "25px",
                  paddingRight: "10px"
                }}>
                  {selectedUpdateForComment.commentsList && selectedUpdateForComment.commentsList.length > 0 ? (
                    selectedUpdateForComment.commentsList.map((comment) => (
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

export default LiveUpdates;
