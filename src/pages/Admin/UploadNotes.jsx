import React, { useState } from "react";
import { uploadNote } from "../../services/notesService";
import { useNavigate } from "react-router-dom";

const UploadNotes = () => {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !year || !semester || !file) {
      alert("All fields are required");
      return;
    }

    try {
      await uploadNote({ title, year, semester, file });
      alert("Note uploaded successfully!");
      setTitle("");
      setYear("");
      setSemester("");
      setFile(null);
    } catch (err) {
      alert("Failed to upload note");
    }
  };

  return (
    <div style={containerStyle}>
      {/* Back Button */}
      <button
        style={backBtnStyle}
        onClick={() => navigate("/admin/dashboard")}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        ← Back to Dashboard
      </button>

      <form style={formStyle} onSubmit={handleSubmit}>
        <h2 style={titleStyle}>Upload Notes</h2>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          style={inputStyle}
        />
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          style={inputStyle}
        />

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          Upload
        </button>
      </form>
    </div>
  );
};

// Styles
const containerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
  fontFamily: "'Poppins', sans-serif",
  padding: "20px",
};

const backBtnStyle = {
  alignSelf: "flex-start",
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
};

const formStyle = {
  backgroundColor: "rgba(255,255,255,0.1)",
  padding: "35px",
  borderRadius: "16px",
  width: "100%",
  maxWidth: "500px",
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  boxShadow: "0 12px 25px rgba(0,0,0,0.35)",
  color: "white",
  backdropFilter: "blur(12px)",
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "20px",
  fontSize: "2rem",
  fontWeight: "700",
  textShadow: "1px 1px 5px rgba(0,0,0,0.3)",
};

const inputStyle = {
  padding: "14px 16px",
  borderRadius: "10px",
  border: "none",
  fontSize: "1rem",
  outline: "none",
  width: "100%",
  transition: "all 0.3s ease",
  backgroundColor: "rgba(255,255,255,0.15)",
  color: "#fff",
};

const buttonStyle = {
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(90deg, #10b981, #06b6d4)",
  color: "white",
  fontSize: "1.1rem",
  fontWeight: 700,
  cursor: "pointer",
  transition: "all 0.2s ease",
  boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
};

export default UploadNotes;
