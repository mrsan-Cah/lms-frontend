import React, { useEffect, useState } from "react";
import { listNotes, deleteNote } from "../../services/notesService";
import { useNavigate } from "react-router-dom";

const ManageNotes = () => {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate(); // for navigation

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await listNotes();
      setNotes(res.data);
    } catch (err) {
      alert("Failed to fetch notes");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await deleteNote(id);
        setNotes(notes.filter((note) => note._id !== id));
      } catch (err) {
        alert("Failed to delete note");
      }
    }
  };

  // Styles
  const containerStyle = {
    padding: "40px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
    fontFamily: "'Poppins', sans-serif",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const titleStyle = {
    fontSize: "2.5rem",
    fontWeight: "700",
    marginBottom: "20px",
    textAlign: "center",
    textShadow: "2px 2px 5px rgba(0,0,0,0.3)",
  };

  const backBtnStyle = {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#10b981",
    color: "#fff",
    fontWeight: 600,
    marginBottom: "30px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    transition: "all 0.2s",
  };

  const tableContainerStyle = {
    width: "90%",
    maxWidth: "1000px",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    backgroundColor: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
  };

  const thStyle = {
    padding: "16px",
    textAlign: "left",
    background: "linear-gradient(90deg, #4f46e5, #06b6d4)",
    fontWeight: "600",
    fontSize: "1rem",
    color: "#fff",
    textTransform: "uppercase",
    letterSpacing: "1px",
  };

  const tdStyle = {
    padding: "14px",
    borderBottom: "1px solid rgba(255,255,255,0.2)",
    fontSize: "0.95rem",
  };

  const rowHoverStyle = {
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const noDataStyle = {
    ...tdStyle,
    textAlign: "center",
    fontStyle: "italic",
    color: "rgba(255,255,255,0.7)",
  };

  const actionBtnStyle = {
    padding: "6px 14px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    marginRight: "8px",
    fontWeight: 600,
    transition: "all 0.2s",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  };

  const deleteBtnStyle = { ...actionBtnStyle, backgroundColor: "#ef4444", color: "white" };
  const viewBtnStyle = { ...actionBtnStyle, backgroundColor: "#3b82f6", color: "white" };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Manage Notes</h1>

      {/* Back to Home Button */}
      <button
        style={backBtnStyle}
        onClick={() => navigate("/admin/dashboard")} // Navigate to home
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        ← Back to Home
      </button>

      <div style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Title</th>
              <th style={thStyle}>Year</th>
              <th style={thStyle}>Semester</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {notes.length === 0 ? (
              <tr>
                <td colSpan="4" style={noDataStyle}>
                  No notes available
                </td>
              </tr>
            ) : (
              notes.map((note, index) => (
                <tr
                  key={note._id}
                  style={{
                    ...rowHoverStyle,
                    backgroundColor:
                      index % 2 === 0
                        ? "rgba(255,255,255,0.05)"
                        : "transparent",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.15)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      index % 2 === 0 ? "rgba(255,255,255,0.05)" : "transparent")
                  }
                >
                  <td style={tdStyle}>{note.title}</td>
                  <td style={tdStyle}>{note.year}</td>
                  <td style={tdStyle}>{note.semester}</td>
                  <td style={tdStyle}>
                    <a
                      href={`http://localhost:5000/uploads/${note.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={viewBtnStyle}
                      onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                    >
                      View PDF
                    </a>
                    <button
                      style={deleteBtnStyle}
                      onClick={() => handleDelete(note._id)}
                      onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageNotes;
