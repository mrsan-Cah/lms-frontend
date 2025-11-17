import React, { useState, useContext } from "react";
import { addStudent } from "../../services/studentService";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const { token } = useContext(AuthContext);
  const [student, setStudent] = useState({
    roll: "",
    name: "",
    dob: "",
    department: "",
    year: "",
    semester: "",
  });

  const [focusFields, setFocusFields] = useState({
    roll: false,
    name: false,
    dob: false,
    department: false,
    year: false,
    semester: false,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleFocus = (field) => {
    setFocusFields({ ...focusFields, [field]: true });
  };

  const handleBlur = (field) => {
    setFocusFields({ ...focusFields, [field]: false });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addStudent(student, token);
      alert("Student added successfully!");
      setStudent({ roll: "", name: "", dob: "", department: "", year: "", semester: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add student");
    }
  };

  const globalStyles = `
    @keyframes rotateBg {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    input:focus {
      outline: none;
      box-shadow: 0 0 15px rgba(250,204,21,0.7);
    }
  `;

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      position: "relative",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      overflow: "hidden",
      background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
    }}>
      <style>{globalStyles}</style>

      {/* Animated Background */}
      <div style={{
        position: "absolute",
        width: "200%",
        height: "200%",
        top: "-50%",
        left: "-50%",
        background: "radial-gradient(circle, #2563eb, #1e3a8a, #4f46e5)",
        animation: "rotateBg 30s linear infinite",
        zIndex: 0,
        filter: "blur(120px)",
      }}></div>

      {/* Floating Shapes */}
      <div style={{
        position: "absolute",
        width: "350px",
        height: "350px",
        background: "rgba(255,255,255,0.08)",
        borderRadius: "50%",
        filter: "blur(120px)",
        top: "-60px",
        right: "-60px",
        zIndex: 0,
      }}></div>
      <div style={{
        position: "absolute",
        width: "220px",
        height: "220px",
        background: "rgba(255,255,255,0.08)",
        borderRadius: "50%",
        filter: "blur(100px)",
        bottom: "-50px",
        left: "-50px",
        zIndex: 0,
      }}></div>

      {/* Form Wrapper */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: "500px",
        zIndex: 1,
        padding: "20px",
      }}>
        {/* Back Button */}
        <button
          style={{
            marginBottom: "25px",
            padding: "10px 18px",
            background: "linear-gradient(90deg, #10b981, #06b6d4)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: 600,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            transition: "all 0.2s ease",
          }}
          onClick={() => navigate("/admin/dashboard")}
          onMouseEnter={(e) => Object.assign(e.target.style, { transform: "scale(1.05)", boxShadow: "0 6px 20px rgba(0,0,0,0.4)" })}
          onMouseLeave={(e) => Object.assign(e.target.style, { transform: "scale(1)", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" })}
        >
          ← Back to Dashboard
        </button>

        {/* Card Form */}
        <form style={{
          position: "relative",
          width: "100%",
          padding: "40px 30px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25), inset 0 0 8px rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          color: "#fff",
          transition: "all 0.3s ease",
        }} onSubmit={handleSubmit}>
          <h2 style={{
            textAlign: "center",
            fontSize: "2rem",
            fontWeight: 700,
            color: "#facc15",
            textShadow: "0 2px 6px rgba(0,0,0,0.5)",
          }}>Add Student</h2>

          {Object.keys(student).map((field) => (
            <div style={{ position: "relative", width: "100%" }} key={field}>
              <input
                name={field}
                type={field === "dob" ? "date" : field === "roll" || field === "year" || field === "semester" ? "number" : "text"}
                value={student[field]}
                onChange={handleChange}
                onFocus={() => handleFocus(field)}
                onBlur={() => handleBlur(field)}
                style={{
                  width: "100%",
                  padding: focusFields[field] || student[field] ? "20px 14px 6px 14px" : "14px",
                  borderRadius: "12px",
                  border: "none",
                  background: "rgba(255,255,255,0.15)",
                  color: "#fff",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "all 0.3s ease",
                  boxShadow: focusFields[field] ? "0 0 15px rgba(250,204,21,0.6)" : "inset 0 0 8px rgba(255,255,255,0.2)",
                }}
                required
              />
              <label style={{
                position: "absolute",
                left: "14px",
                top: focusFields[field] || student[field] ? "-8px" : "50%",
                transform: focusFields[field] || student[field] ? "translateY(0)" : "translateY(-50%)",
                color: focusFields[field] ? "#fff" : "#facc15",
                fontSize: focusFields[field] || student[field] ? "0.8rem" : "1rem",
                pointerEvents: "none",
                transition: "0.3s ease all",
              }}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
            </div>
          ))}

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(270deg, #facc15, #f43f5e, #3b82f6, #facc15)",
              backgroundSize: "400% 400%",
              color: "#1f2937",
              fontSize: "1.1rem",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 0 15px rgba(250,204,21,0.6)",
              transition: "all 0.4s ease, background-position 2s linear",
            }}
            onMouseEnter={(e) => Object.assign(e.target.style, { transform: "scale(1.05) rotate(-1deg)", boxShadow: "0 0 30px rgba(250,204,21,0.9), 0 0 20px rgba(244,63,94,0.6)", backgroundPosition: "100% 0" })}
            onMouseLeave={(e) => Object.assign(e.target.style, { transform: "scale(1) rotate(0deg)", boxShadow: "0 0 15px rgba(250,204,21,0.6)", backgroundPosition: "0 0" })}
          >
            Add Student
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
