import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHome, FaBook, FaPaperPlane, FaUserCircle } from "react-icons/fa";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const storedStudent = JSON.parse(localStorage.getItem("student"));
    if (!storedStudent) {
      navigate("/student/login");
    } else {
      setStudent(storedStudent);
    }
  }, [navigate]);

  // Styles
  const containerStyle = {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#fff",
  };

  const sidebarStyle = {
    width: "220px",
    background: "#1e293b",
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    boxShadow: "2px 0 15px rgba(0,0,0,0.4)",
  };

  const sidebarTitleStyle = {
    fontSize: "1.8rem",
    fontWeight: "bold",
    marginBottom: "30px",
    textAlign: "center",
    color: "#fff",
    letterSpacing: "1px",
  };

  const sidebarItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 15px",
    borderRadius: "10px",
    cursor: "pointer",
    marginBottom: "12px",
    transition: "all 0.25s ease",
    fontWeight: 500,
  };

  const sidebarItemHover = {
    background: "#334155",
    transform: "scale(1.03)",
  };

  const mainStyle = {
    flex: 1,
    background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
    padding: "40px 30px",
  };

  const titleStyle = {
    fontSize: "2.8rem",
    fontWeight: "bold",
    marginBottom: "30px",
    textAlign: "center",
    textShadow: "2px 2px 12px rgba(0,0,0,0.35)",
  };

  const profileCardStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "rgba(255,255,255,0.05)",
    padding: "25px",
    borderRadius: "20px",
    marginBottom: "40px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  };

  const avatarStyle = {
    fontSize: "5rem",
    marginBottom: "15px",
    color: "#facc15",
  };

  const infoTableStyle = {
    color: "white",
    fontSize: "1rem",
    textAlign: "left",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    padding: "15px 25px",
    minWidth: "250px",
    width: "100%",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "25px",
  };

  const cardStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "25px 20px",
    borderRadius: "16px",
    fontSize: "1.2rem",
    fontWeight: 600,
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 25px rgba(0,0,0,0.35)",
    textAlign: "center",
    minHeight: "140px",
    position: "relative",
    overflow: "hidden",
  };

  const iconStyle = {
    fontSize: "2.5rem",
    marginBottom: "10px",
  };

  const subtitleStyle = {
    fontSize: "0.9rem",
    fontWeight: 400,
    marginTop: "5px",
    opacity: 0.85,
  };

  const cards = [
    {
      text: "View Notes",
      icon: <FaBook style={iconStyle} />,
      subtitle: "See your course notes",
      color: "linear-gradient(45deg, #3b82f6, #2563eb)",
      path: "/student/notes",
    },
    {
      text: "Request Notes",
      icon: <FaPaperPlane style={iconStyle} />,
      subtitle: "Request new notes",
      color: "linear-gradient(45deg, #10b981, #059669)",
      path: "/student/request-notes",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("student");
    navigate("/student/login");
  };

  return (
    <div style={containerStyle}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <div style={sidebarTitleStyle}>LMS Student</div>
        <div
          style={sidebarItemStyle}
          onClick={() => navigate("/")}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, sidebarItemHover)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, sidebarItemStyle)}
        >
          <FaHome /> Home
        </div>
        <div
          style={sidebarItemStyle}
          onClick={handleLogout}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, sidebarItemHover)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, sidebarItemStyle)}
        >
          Logout
        </div>
      </div>

      {/* Main Content */}
      <div style={mainStyle}>
        <h1 style={titleStyle}>Welcome, {student?.name || "Student"}!</h1>

        {/* Profile Card */}
        {student && (
          <div style={profileCardStyle}>
            <FaUserCircle style={avatarStyle} />
            <table style={infoTableStyle}>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 600, padding: "5px 15px" }}>Roll No:</td>
                  <td style={{ padding: "5px 15px" }}>{student.roll}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600, padding: "5px 15px" }}>Department:</td>
                  <td style={{ padding: "5px 15px" }}>{student.department}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600, padding: "5px 15px" }}>Year:</td>
                  <td style={{ padding: "5px 15px" }}>{student.year}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600, padding: "5px 15px" }}>Semester:</td>
                  <td style={{ padding: "5px 15px" }}>{student.semester}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Action Cards */}
        <div style={gridStyle}>
          {cards.map((card) => (
            <div
              key={card.text}
              style={{ ...cardStyle, background: card.color }}
              onClick={() => navigate(card.path)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px) scale(1.08)";
                e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.35)";
              }}
            >
              {card.icon}
              <span>{card.text}</span>
              <span style={subtitleStyle}>{card.subtitle}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
