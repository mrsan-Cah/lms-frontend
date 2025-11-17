import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";

// Admin Pages
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminRegister from "./pages/Admin/AdminRegister";
import Dashboard from "./pages/Admin/Dashboard";
import AddStudent from "./pages/Admin/AddStudent";
import StudentList from "./pages/Admin/StudentList";
import UploadNotes from "./pages/Admin/UploadNotes";
import ManageNotes from "./pages/Admin/ManageNotes";
import ViewRequests from "./pages/Admin/ViewRequests";

// Student Pages
import StudentLogin from "./pages/Student/StudentLogin";
import StudentDashboard from "./pages/Student/Dashboard";
import NotesPage from "./pages/Student/Notes";           // New Notes Page
import RequestNotesPage from "./pages/Student/RequestNotes"; // New Request Notes Page

// Context
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Admin Routes */}
          <Route path="/admin/register" element={<AdminRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/add-student" element={<AddStudent />} />
          <Route path="/admin/student-list" element={<StudentList />} />
          <Route path="/admin/upload-notes" element={<UploadNotes />} />
          <Route path="/admin/manage-notes" element={<ManageNotes />} />
          <Route path="/admin/view-requests" element={<ViewRequests />} />

          {/* Student Routes */}
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/notes" element={<NotesPage />} />               {/* Notes Page */}
          <Route path="/student/request-notes" element={<RequestNotesPage />} /> {/* Request Notes Page */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
