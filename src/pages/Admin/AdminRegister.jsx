import React, { useState } from "react";
import { registerAdmin } from "../../services/adminService";
import { useNavigate, Link } from "react-router-dom";

const AdminRegister = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Internal CSS as JS objects
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #3b82f6, #2563eb)",
    color: "white",
    padding: "20px",
    textAlign: "center",
  };

  const formStyle = {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
    width: "100%",
    maxWidth: "400px",
  };

  const inputStyle = {
    marginBottom: "15px",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    width: "100%",
    fontSize: "1rem",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    fontSize: "1.1rem",
    cursor: "pointer",
    transition: "all 0.2s",
  };

  const linkStyle = {
    color: "#facc15",
    textDecoration: "underline",
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "20px" }}>
        Admin Register
      </h2>
      <form style={formStyle} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          Register
        </button>
      </form>
      <p style={{ marginTop: "15px" }}>
        Already have an account?{" "}
        <Link to="/admin/login" style={linkStyle}>
          Login here
        </Link>
      </p>
    </div>
  );

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await registerAdmin({ username, password });
      alert("Registered successfully!");
      navigate("/admin/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed!");
    }
  }
};

export default AdminRegister;
