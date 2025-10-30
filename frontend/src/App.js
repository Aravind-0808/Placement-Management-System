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
import AdminPhotopage from "./Pages/Admin/AdminPhotopage";
import AdminJobpage from "./Pages/Admin/AdminJobpage";
import AdminUpdatespage from "./Pages/Admin/AdminUpdatespage";
import AdminStudentpage from "./Pages/Admin/AdminStudentpage";
import AdminFeedbackpage from "./Pages/Admin/AdminFeedbackpage";
import AdminApplicationpage from "./Pages/Admin/AdminApplicationpage";

// Student Pages
import StudentDashboardPage from "./Pages/Students/StudentDashboardPage";

// SuperAdmin Pages
import SuperAdminDashboardPage from "./Pages/SuperAdmin/SuperAdminDashboardPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Login/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/admin/register" element={<AdminRegister/>} />

        {/* Alumni Routes */}
        <Route path="/alumini/dash" element={<AlumniDashboardPage/>} />
        <Route path="/alumini/apply-job" element={<AlumniJobpage/>} />
        <Route path="/alumini/photo-gallery" element={<AlumniPhotopage/>} />
        <Route path="/alumini/live-updates" element={<AlumniLiveUpdatesPage/>} />
        <Route path="/alumini/feedback" element={<AlumniFeedbackpage/>} />
        <Route path="/alumini/update-profile" element={<AlumniProfilepage/>} />

        {/* Admin Routes */}
        <Route path="/admin/dash" element={<AdminDashboardPage/>} />
        <Route path="/admin/job" element={<AdminJobpage/>} />
        <Route path="/admin/photo" element={<AdminPhotopage/>} />
        <Route path="/admin/updates" element={<AdminUpdatespage/>} />
        <Route path="/admin/users" element={<AdminStudentpage/>} />
        <Route path="/admin/feedback" element={<AdminFeedbackpage/>} />
        <Route path="/admin/application" element={<AdminApplicationpage/>} />

        {/* Student Routes */}
        <Route path="/student/dash" element={<StudentDashboardPage/>} />

        {/* SuperAdmin Routes */}
        <Route path="/superadmin/dash" element={<SuperAdminDashboardPage/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
