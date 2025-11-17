import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ViewRequests = () => {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/requests/requests");
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching requests");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/requests/requests/${id}`, { status });
      fetchRequests(); // refresh table
    } catch (err) {
      console.error(err);
      alert("Error updating status");
    }
  };

  return (
    <div style={containerStyle}>
      {/* Back/Home Button */}
      <button onClick={() => navigate("/admin/dashboard")} style={backBtnStyle}>
        ← Back to Dashboard
      </button>

      <h2 style={titleStyle}>Student Requests</h2>

      <div style={tableWrapperStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Roll No</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Note Title</th>
              <th style={thStyle}>Year</th>
              <th style={thStyle}>Semester</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.length > 0 ? (
              requests.map((req) => (
                <tr key={req._id} style={trHoverStyle}>
                  <td style={tdStyle}>{req.studentRoll}</td>
                  <td style={tdStyle}>{req.studentName}</td>
                  <td style={tdStyle}>{req.noteTitle}</td>
                  <td style={tdStyle}>{req.year}</td>
                  <td style={tdStyle}>{req.semester}</td>
                  <td style={{ ...tdStyle, fontWeight: 600, color: req.status === "Approved" ? "#10b981" : req.status === "Rejected" ? "#ef4444" : "#f59e0b" }}>
                    {req.status}
                  </td>
                  <td style={tdStyle}>
                    {req.status === "Pending" && (
                      <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                        <button onClick={() => handleStatusChange(req._id, "Approved")} style={approveBtnStyle}>Approve</button>
                        <button onClick={() => handleStatusChange(req._id, "Rejected")} style={rejectBtnStyle}>Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "15px" }}>No requests yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Styles
const containerStyle = {
  padding: "30px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  background: "linear-gradient(135deg, #f3f4f6, #e5e7eb)",
  minHeight: "100vh",
};

const backBtnStyle = {
  padding: "8px 15px",
  background: "#3b82f6",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: 600,
  marginBottom: "20px",
  transition: "all 0.2s ease",
};

const titleStyle = {
  fontSize: "2.2rem",
  marginBottom: "25px",
  textAlign: "center",
  fontWeight: "700",
  color: "#1f2937",
  textShadow: "1px 1px 4px rgba(0,0,0,0.1)",
};

const tableWrapperStyle = {
  overflowX: "auto",
  borderRadius: "12px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  background: "#fff",
  padding: "15px",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  minWidth: "700px",
};

const thStyle = {
  borderBottom: "2px solid #e5e7eb",
  padding: "12px",
  textAlign: "center",
  background: "#f9fafb",
  fontWeight: 600,
  color: "#374151",
};

const tdStyle = {
  borderBottom: "1px solid #e5e7eb",
  padding: "10px",
  textAlign: "center",
  color: "#374151",
};

const trHoverStyle = {
  transition: "all 0.2s ease",
  cursor: "default",
};

const approveBtnStyle = {
  padding: "6px 12px",
  background: "#10b981",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: 600,
  transition: "all 0.2s ease",
};

const rejectBtnStyle = {
  padding: "6px 12px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: 600,
  transition: "all 0.2s ease",
};

export default ViewRequests;
