import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  // Container style
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    gap: "30px",
    background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
    color: "white",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
    padding: "20px",
  };

  // Background shapes for style
  const shapeStyle = {
    position: "absolute",
    borderRadius: "50%",
    filter: "blur(120px)",
    opacity: 0.4,
  };

  // Title style
  const titleStyle = {
    fontSize: "4rem",
    fontWeight: "bold",
    marginBottom: "10px",
    zIndex: 1,
  };

  const subtitleStyle = {
    fontSize: "1.3rem",
    marginBottom: "20px",
    zIndex: 1,
  };

  // Buttons container
  const buttonsContainer = {
    display: "flex",
    flexDirection: "row",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
    zIndex: 1,
  };

  // Common button style
  const buttonStyle = {
    padding: "12px 30px",
    borderRadius: "12px",
    fontSize: "1.1rem",
    fontWeight: 600,
    cursor: "pointer",
    border: "none",
    transition: "all 0.3s ease",
    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
  };

  const adminBtnStyle = {
    ...buttonStyle,
    background: "linear-gradient(45deg, #3b82f6, #2563eb)",
    color: "white",
  };

  const studentBtnStyle = {
    ...buttonStyle,
    background: "linear-gradient(45deg, #10b981, #059669)",
    color: "white",
  };

  return (
    <div style={containerStyle}>
      {/* Background shapes */}
      <div style={{ ...shapeStyle, width: "300px", height: "300px", background: "#facc15", top: "-50px", left: "-50px" }}></div>
      <div style={{ ...shapeStyle, width: "400px", height: "400px", background: "#ec4899", bottom: "-100px", right: "-100px" }}></div>

      <h1 style={titleStyle}>Welcome to LMS</h1>
      <p style={subtitleStyle}>Learning Management System for Students & Admin</p>

      <div style={buttonsContainer}>
        <button
          style={adminBtnStyle}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          onClick={() => navigate("/admin/login")}
        >
          Admin Login
        </button>
        <button
          style={studentBtnStyle}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          onClick={() => navigate("/student/login")}
        >
          Student Login
        </button>
      </div>
    </div>
  );
};

export default Home;
