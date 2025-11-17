import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const RequestNotes = () => {
  const student = JSON.parse(localStorage.getItem("student"));
  const [noteTitle, setNoteTitle] = useState("");
  const [semester, setSemester] = useState(student?.semester || 1);
  const [year, setYear] = useState(student?.year || 1);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!noteTitle) return alert("Please enter note title");

    try {
      await axios.post("http://localhost:5000/api/requests/request", {
        studentRoll: student.roll,
        studentName: student.name,
        noteTitle,
        year,
        semester,
      });
      alert("Request submitted successfully!");
      setNoteTitle("");
    } catch (err) {
      console.error(err);
      alert("Error submitting request");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Segoe UI", maxWidth: "500px", margin: "auto" }}>
      <h2 style={{ fontSize: "2rem", marginBottom: "25px", textAlign: "center" }}>Request Notes</h2>
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="text"
          placeholder="Enter Note Title"
          value={noteTitle}
          onChange={(e) => setNoteTitle(e.target.value)}
          style={{ padding: "10px 15px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" }}
        />

        <div style={{ display: "flex", gap: "15px" }}>
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          >
            {[1, 2, 3, 4].map((y) => (
              <option key={y} value={y}>{`Year ${y}`}</option>
            ))}
          </select>

          <select
            value={semester}
            onChange={(e) => setSemester(Number(e.target.value))}
            style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={s}>{`Semester ${s}`}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          style={{
            padding: "12px 0",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(45deg, #3b82f6, #2563eb)",
            color: "white",
            fontSize: "1rem",
            fontWeight: 600,
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = 0.85}
          onMouseLeave={(e) => e.currentTarget.style.opacity = 1}
        >
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default RequestNotes;
