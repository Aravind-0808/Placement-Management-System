import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth Pages
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import AdminRegister from "./Pages/Auth/AdminRegister";

// Alumni Pages
import AlumniDashboardPage from "./Pages/Alumini/Home";
import AlumniJobpage from "./Pages/Alumini/ApplyJobpage";
import AlumniPhotopage from "./Pages/Alumini/Photopage";
import AlumniLiveUpdatesPage from "./Pages/Alumini/LiveUpdatespage";
import AlumniFeedbackpage from "./Pages/Alumini/Feedbackpage";
import AlumniProfilepage from "./Pages/Alumini/Profilepage";

// Admin Pages
import AdminDashboardPage from "./Pages/Admin/Adminpage";
import AdminBatchpage from "./Pages/Admin/AdminBatchpage";
import AdminPhotopage from "./Pages/Admin/AdminPhotopage";
import AdminJobpage from "./Pages/Admin/AdminJobpage";
import AdminUpdatespage from "./Pages/Admin/AdminUpdatespage";
import AdminStudentpage from "./Pages/Admin/AdminStudentpage";
import AdminFeedbackpage from "./Pages/Admin/AdminFeedbackpage";

// Student Pages
import StudentDashboardPage from "./Pages/Students/StudentDashboardPage";
import StudentApplyJobPage from "./Pages/Students/ApplyJobpage";
import StudentPhotopage from "./Pages/Students/Photopage";
import StudentLiveUpdatesPage from "./Pages/Students/LiveUpdatespage";
import StudentFeedbackpage from "./Pages/Students/Feedbackpage";
import StudentProfilepage from "./Pages/Students/Profilepage";

// SuperAdmin Pages
import SuperAdminDashboardPage from "./Pages/SuperAdmin/SuperAdminDashboardPage";
import SuperAdminAdminpage from "./Pages/SuperAdmin/SuperAdminAdminpage";
import SuperAdminBatchpage from "./Pages/SuperAdmin/SuperAdminBatchpage";
import SuperAdminStudentpage from "./Pages/SuperAdmin/SuperAdminStudentpage";
import SuperAdminJobpage from "./Pages/SuperAdmin/SuperAdminJobpage";
import SuperAdminPhotopage from "./Pages/SuperAdmin/SuperAdminPhotopage";
import SuperAdminUpdatespage from "./Pages/SuperAdmin/SuperAdminUpdatespage";
import SuperAdminFeedbackpage from "./Pages/SuperAdmin/SuperAdminFeedbackpage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/register" element={<AdminRegister />} />

        {/* Alumni Routes */}
        <Route path="/alumini/dash" element={<AlumniDashboardPage />} />
        <Route path="/alumini/apply-job" element={<AlumniJobpage />} />
        <Route path="/alumini/photo-gallery" element={<AlumniPhotopage />} />
        <Route path="/alumini/live-updates" element={<AlumniLiveUpdatesPage />} />
        <Route path="/alumini/feedback" element={<AlumniFeedbackpage />} />
        <Route path="/alumini/update-profile" element={<AlumniProfilepage />} />

        {/* Admin Routes */}
        <Route path="/admin/dash" element={<AdminDashboardPage />} />
        <Route path="/admin/batch" element={<AdminBatchpage />} />
        <Route path="/admin/job" element={<AdminJobpage />} />
        <Route path="/admin/photo" element={<AdminPhotopage />} />
        <Route path="/admin/updates" element={<AdminUpdatespage />} />
        <Route path="/admin/users" element={<AdminStudentpage />} />
        <Route path="/admin/feedback" element={<AdminFeedbackpage />} />

        {/* Student Routes */}
        <Route path="/student/dash" element={<StudentDashboardPage />} />
        <Route path="/student/apply-job" element={<StudentApplyJobPage />} />
        <Route path="/student/photo-gallery" element={<StudentPhotopage />} />
        <Route path="/student/live-updates" element={<StudentLiveUpdatesPage />} />
        <Route path="/student/feedback" element={<StudentFeedbackpage />} />
        <Route path="/student/update-profile" element={<StudentProfilepage />} />

        {/* SuperAdmin Routes */}
        <Route path="/superadmin/dash" element={<SuperAdminDashboardPage />} />
        <Route path="/superadmin/admins" element={<SuperAdminAdminpage />} />
        <Route path="/superadmin/batch" element={<SuperAdminBatchpage />} />
        <Route path="/superadmin/users" element={<SuperAdminStudentpage />} />
        <Route path="/superadmin/job" element={<SuperAdminJobpage />} />
        <Route path="/superadmin/photo" element={<SuperAdminPhotopage />} />
        <Route path="/superadmin/updates" element={<SuperAdminUpdatespage />} />
        <Route path="/superadmin/feedback" element={<SuperAdminFeedbackpage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
