import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserPlus, FaUsers, FaFileUpload, FaFolderOpen, FaHome, FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const containerStyle = {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#fff",
    background: "#0f172a",
  };

  const sidebarStyle = {
    width: "240px",
    background: "linear-gradient(180deg, #1e293b, #0f172a)",
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    boxShadow: "2px 0 15px rgba(0,0,0,0.4)",
    justifyContent: "space-between",
    transition: "all 0.3s ease",
  };

  const sidebarTitleStyle = {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "35px",
    textAlign: "center",
    color: "#facc15",
    textShadow: "0 2px 8px rgba(0,0,0,0.5)",
  };

  const sidebarItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    marginBottom: "12px",
    fontWeight: 500,
    transition: "all 0.3s ease",
  };

  const sidebarItemHover = {
    background: "rgba(250,204,21,0.2)",
    transform: "scale(1.03)",
    color: "#facc15",
  };

  const logoutStyle = {
    ...sidebarItemStyle,
    background: "#dc2626",
    justifyContent: "center",
    fontWeight: 600,
  };

  const logoutHover = {
    background: "#b91c1c",
    transform: "scale(1.03)",
  };

  const mainStyle = {
    flex: 1,
    padding: "40px 30px",
    background: "linear-gradient(135deg, #1e293b, #0f172a)",
    position: "relative",
    overflow: "hidden",
  };

  const titleStyle = {
    fontSize: "3rem",
    fontWeight: "bold",
    marginBottom: "40px",
    textAlign: "center",
    textShadow: "2px 2px 10px rgba(250,204,21,0.6)",
    color: "#facc15",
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
    borderRadius: "20px",
    fontSize: "1.2rem",
    fontWeight: 600,
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
    textAlign: "center",
    minHeight: "150px",
    position: "relative",
    overflow: "hidden",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
  };

  const iconStyle = {
    fontSize: "3rem",
    marginBottom: "12px",
    transition: "all 0.3s ease",
  };

  const subtitleStyle = {
    fontSize: "0.9rem",
    fontWeight: 400,
    marginTop: "5px",
    opacity: 0.8,
  };

  const buttons = [
    { text: "Add Student", icon: <FaUserPlus style={iconStyle} />, subtitle: "Register new students", color: "linear-gradient(45deg, #3b82f6, #2563eb)", path: "/admin/add-student" },
    { text: "Student List", icon: <FaUsers style={iconStyle} />, subtitle: "View all students", color: "linear-gradient(45deg, #10b981, #059669)", path: "/admin/student-list" },
    { text: "Upload Notes", icon: <FaFileUpload style={iconStyle} />, subtitle: "Upload course notes", color: "linear-gradient(45deg, #facc15, #eab308)", path: "/admin/upload-notes" },
    { text: "Manage Notes", icon: <FaFolderOpen style={iconStyle} />, subtitle: "Edit or delete notes", color: "linear-gradient(45deg, #ef4444, #b91c1c)", path: "/admin/manage-notes" },
    { text: "View Requests", icon: <FaUsers style={iconStyle} />, subtitle: "View student note requests", color: "linear-gradient(45deg, #8b5cf6, #6366f1)", path: "/admin/view-requests" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={containerStyle}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <div>
          <div style={sidebarTitleStyle}>LMS Admin</div>
          <div
            style={sidebarItemStyle}
            onClick={() => navigate("/")}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, sidebarItemHover)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, sidebarItemStyle)}
          >
            <FaHome /> Home
          </div>
          {buttons.map((btn) => (
            <div
              key={btn.text}
              style={sidebarItemStyle}
              onClick={() => navigate(btn.path)}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, sidebarItemHover)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, sidebarItemStyle)}
            >
              {btn.icon} {btn.text}
            </div>
          ))}
        </div>
        <div
          style={logoutStyle}
          onClick={handleLogout}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, logoutHover)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, logoutStyle)}
        >
          <FaSignOutAlt style={{ marginRight: "8px" }} /> Logout
        </div>
      </div>

      {/* Main Content */}
      <div style={mainStyle}>
        <h1 style={titleStyle}>Admin Dashboard</h1>
        <div style={gridStyle}>
          {buttons.map((btn) => (
            <div
              key={btn.text}
              style={{
                ...cardStyle,
                background: btn.color,
              }}
              onClick={() => navigate(btn.path)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px) scale(1.08)";
                e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.5)";
                e.currentTarget.style.background = `linear-gradient(135deg, rgba(255,255,255,0.15), ${btn.color})`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
                e.currentTarget.style.background = btn.color;
              }}
            >
              {btn.icon}
              <span>{btn.text}</span>
              <span style={subtitleStyle}>{btn.subtitle}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
