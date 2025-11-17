import React, { useState, useContext } from "react";
import { loginAdmin } from "../../services/adminService";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await loginAdmin({ username, password });
      login(res.data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed!");
    }
  }

  const [hoverCard, setHoverCard] = useState(false);
  const [hoverButton, setHoverButton] = useState(false);
  const [focusUsername, setFocusUsername] = useState(false);
  const [focusPassword, setFocusPassword] = useState(false);

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      padding: "20px",
      background: "#0f172a",
      position: "relative",
      overflow: "hidden",
    },
    particles: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      zIndex: 0,
      pointerEvents: "none",
      backgroundImage: `radial-gradient(#facc15 1px, transparent 1px),
                        radial-gradient(#f43f5e 1px, transparent 1px)`,
      backgroundSize: "50px 50px",
      animation: "moveParticles 20s linear infinite",
    },
    overlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.6)",
      zIndex: 1,
    },
    card: {
      position: "relative",
      zIndex: 2,
      maxWidth: "420px",
      width: "100%",
      borderRadius: "25px",
      padding: "50px 35px",
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(20px)",
      boxShadow: hoverCard
        ? "0 30px 60px rgba(250,204,21,0.6), 0 0 30px rgba(244,63,94,0.5)"
        : "0 15px 40px rgba(0,0,0,0.5)",
      border: "2px solid rgba(250,204,21,0.5)",
      transition: "all 0.4s ease",
      transform: hoverCard ? "rotateX(5deg) rotateY(5deg) scale(1.03)" : "none",
    },
    title: {
      textAlign: "center",
      color: "#facc15",
      marginBottom: "35px",
      fontWeight: "800",
      fontSize: "2.4rem",
      textShadow: "0 2px 8px rgba(0,0,0,0.6)",
    },
    floatingInputContainer: {
      position: "relative",
      marginBottom: "25px",
    },
    input: {
      width: "100%",
      padding: "14px 14px 14px 14px",
      borderRadius: "12px",
      border: "none",
      background: "rgba(255,255,255,0.15)",
      color: "#fff",
      fontSize: "1rem",
      outline: "none",
      transition: "all 0.3s ease",
    },
    label: {
      position: "absolute",
      top: "50%",
      left: "15px",
      color: "#facc15",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      transition: "0.3s ease all",
    },
    inputFocus: {
      paddingTop: "20px",
      paddingBottom: "6px",
    },
    labelFocus: {
      top: "6px",
      fontSize: "0.8rem",
      color: "#fff",
    },
    button: {
      width: "100%",
      padding: "14px",
      borderRadius: "12px",
      border: "none",
      background: "linear-gradient(45deg, #facc15, #f43f5e, #3b82f6)",
      color: "#1f2937",
      fontSize: "1.1rem",
      fontWeight: "700",
      cursor: "pointer",
      transition: "all 0.3s",
      boxShadow: "0 0 15px rgba(250,204,21,0.6)",
    },
    buttonHover: {
      background: "linear-gradient(45deg, #f43f5e, #facc15, #3b82f6)",
      transform: "scale(1.05)",
      boxShadow: "0 0 25px rgba(250,204,21,0.8), 0 0 15px rgba(244,63,94,0.6)",
    },
    link: {
      color: "#facc15",
      textDecoration: "underline",
    },
    footerText: {
      textAlign: "center",
      marginTop: "25px",
      color: "white",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.particles}></div>
      <div style={styles.overlay}></div>
      <div
        style={styles.card}
        onMouseEnter={() => setHoverCard(true)}
        onMouseLeave={() => setHoverCard(false)}
      >
        <h2 style={styles.title}>Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.floatingInputContainer}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onFocus={() => setFocusUsername(true)}
              onBlur={() => setFocusUsername(false)}
              required
              className="form-control"
              style={{
                ...styles.input,
                ...(focusUsername || username ? styles.inputFocus : {}),
              }}
            />
            <label
              style={{
                ...styles.label,
                ...(focusUsername || username ? styles.labelFocus : {}),
              }}
            >
              Username
            </label>
          </div>
          <div style={styles.floatingInputContainer}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusPassword(true)}
              onBlur={() => setFocusPassword(false)}
              required
              className="form-control"
              style={{
                ...styles.input,
                ...(focusPassword || password ? styles.inputFocus : {}),
              }}
            />
            <label
              style={{
                ...styles.label,
                ...(focusPassword || password ? styles.labelFocus : {}),
              }}
            >
              Password
            </label>
          </div>
          <button
            type="submit"
            style={hoverButton ? { ...styles.button, ...styles.buttonHover } : styles.button}
            onMouseEnter={() => setHoverButton(true)}
            onMouseLeave={() => setHoverButton(false)}
          >
            Login
          </button>
        </form>
        <p style={styles.footerText}>
          Don't have an account?{" "}
          <Link to="/admin/register" style={styles.link}>
            Register here
          </Link>
        </p>
      </div>

      <style>
        {`
          @keyframes moveParticles {
            0% {background-position: 0 0, 25px 25px;}
            100% {background-position: 50px 50px, 75px 75px;}
          }
        `}
      </style>
    </div>
  );
};

export default AdminLogin;
