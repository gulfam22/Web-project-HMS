import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import RequireAdmin from './auth/RequireAdmin';
import RequireStudent from './auth/RequireStudent';

// Pages
import AdminLogin from './pages/login/AdminLogin.jsx';
import StudentLogin from './pages/login/StudentLogin.jsx';
import Signup from './pages/login/Signup.jsx';
import AdminDashboard from './pages/admin/Dashboard.jsx';
import RoomManagement from './pages/admin/RoomManagement.jsx';
import StudentManagement from './pages/admin/StudentManagement.jsx';
import StudentAdmission from './pages/admin/StudentAdmission.jsx';
import MessManagement from './pages/admin/MessManagement.jsx';
import FeeManagement from './pages/admin/FeeManagement.jsx';
import StaffManagement from './pages/admin/StaffManagement.jsx';
import AdminComplaints from './pages/admin/Complaints.jsx';
import StudentDashboard from './pages/student/Dashboard.jsx';
import StudentComplaints from './pages/student/Complaints.jsx';
import StudentProfile from './pages/student/Profile.jsx';
import PagePlaceholder from './pages/PagePlaceholder.jsx';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Navigate to="/login/student" replace />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/login/student" element={<StudentLogin />} />
          <Route path="/signup" element={<Signup />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
          <Route path="/admin/admission" element={<RequireAdmin><StudentAdmission /></RequireAdmin>} />
          <Route path="/admin/residents" element={<RequireAdmin><StudentManagement /></RequireAdmin>} />
          <Route path="/admin/rooms" element={<RequireAdmin><RoomManagement /></RequireAdmin>} />
          <Route path="/admin/fees" element={<RequireAdmin><FeeManagement /></RequireAdmin>} />
// ... inside Routes
          <Route path="/admin/mess" element={<RequireAdmin><MessManagement /></RequireAdmin>} />

          <Route path="/admin/complaints" element={<RequireAdmin><AdminComplaints /></RequireAdmin>} />
          <Route path="/admin/staff" element={<RequireAdmin><StaffManagement /></RequireAdmin>} />

          {/* Student Routes */}
          <Route path="/student/dashboard" element={<RequireStudent><StudentDashboard /></RequireStudent>} />
          <Route path="/student/profile" element={<RequireStudent><StudentProfile /></RequireStudent>} />
          <Route path="/student/fees" element={<RequireStudent><PagePlaceholder title="My Fees" role="student" /></RequireStudent>} />
          <Route path="/student/mess" element={<RequireStudent><PagePlaceholder title="My Mess" role="student" /></RequireStudent>} />
          <Route path="/student/complaints" element={<RequireStudent><StudentComplaints /></RequireStudent>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
