import React, { useEffect, useState, useContext } from "react";
import { listStudents } from "../../services/studentService";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const StudentList = () => {
  const { token } = useContext(AuthContext);
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await listStudents(token);
        setStudents(res.data);
      } catch (err) {
        alert("Failed to fetch students");
      }
    };
    fetchStudents();
  }, [token]);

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

  const tableContainerStyle = {
    width: "90%",
    maxWidth: "1200px",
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
    textAlign: "center",
    background: "linear-gradient(90deg, #4f46e5, #06b6d4)",
    fontWeight: "600",
    fontSize: "1rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "#fff",
  };

  const tdStyle = {
    padding: "14px",
    textAlign: "center",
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

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Student List</h1>

      {/* Back to Dashboard Button */}
      <button
        style={backBtnStyle}
        onClick={() => navigate("/admin/dashboard")}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        ← Back to Dashboard
      </button>

      <div style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Roll</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>DOB</th>
              <th style={thStyle}>Department</th>
              <th style={thStyle}>Year</th>
              <th style={thStyle}>Semester</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" style={noDataStyle}>
                  No students available
                </td>
              </tr>
            ) : (
              students.map((s, index) => (
                <tr
                  key={s._id}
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
                  <td style={tdStyle}>{s.roll}</td>
                  <td style={tdStyle}>{s.name}</td>
                  <td style={tdStyle}>{new Date(s.dob).toLocaleDateString()}</td>
                  <td style={tdStyle}>{s.department}</td>
                  <td style={tdStyle}>{s.year}</td>
                  <td style={tdStyle}>{s.semester}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;
