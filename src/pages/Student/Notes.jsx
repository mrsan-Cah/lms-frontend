import React, { useEffect, useState } from "react";
import { listNotes } from "../../services/notesService";

const NotesPage = () => {
  const student = JSON.parse(localStorage.getItem("student"));
  const [semester, setSemester] = useState(student?.semester || 1);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!student) return;

    const fetchNotes = async () => {
      try {
        const res = await listNotes(student.year, semester);
        setNotes(res.data);
      } catch (err) {
        console.error("Error fetching notes:", err);
      }
    };

    fetchNotes();
  }, [student, semester]);

  return (
    <div style={{ padding: "30px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h2 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "20px", color: "#1e293b" }}>
        Your Notes
      </h2>

      {/* Semester Selector */}
      <div style={{ marginBottom: "30px", display: "flex", alignItems: "center", gap: "15px" }}>
        <label style={{ fontWeight: 600, fontSize: "1rem" }}>Select Semester:</label>
        <select
          value={semester}
          onChange={(e) => setSemester(Number(e.target.value))}
          style={{
            padding: "8px 14px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Notes Grid */}
      {notes.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          {notes.map((note) => (
            <div
              key={note._id}
              style={{
                background: "#ffffff",
                borderRadius: "12px",
                padding: "20px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
              }}
            >
              <h3 style={{ fontSize: "1.2rem", fontWeight: "bold", marginBottom: "10px", color: "#1e293b" }}>
                {note.title}
              </h3>
              <p style={{ margin: "5px 0", color: "#475569" }}>
                <strong>Year:</strong> {note.year}
              </p>
              <p style={{ margin: "5px 0", color: "#475569" }}>
                <strong>Semester:</strong> {note.semester}
              </p>
              <a
                href={`http://localhost:5000/uploads/${note.file}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "10px",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  background: "#3b82f6",
                  color: "white",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                View PDF
              </a>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center", fontSize: "1.1rem", color: "#334155", marginTop: "40px" }}>
          No notes available for semester {semester}.
        </p>
      )}
    </div>
  );
};

export default NotesPage;
