import { BrowserRouter, Routes, Route } from "react-router-dom";
import Quiz from "./Components/Quiz_1";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register"
import Jobpage from "./Pages/ApplyJobpage";
import ApplicationTrackerpage from "./Pages/ApplicationTrackerpage";
import Photopage from "./Pages/Photopage";
import LiveUpdatesPage from "./Pages/LiveUpdatespage";
import PlacedStudentspage from "./Pages/PlacedStudentspage";
import Feedbackpage from "./Pages/Feedbackpage";
import AdminPhotopage from "./Pages/AdminPhotopage";
import AdminJobpage from "./Pages/AdminJobpage";
import AdminUpdatespage from "./Pages/AdminUpdatespage";
import AdminStudentpage from "./Pages/AdminStudentpage";
import AdminFeedbackpage from "./Pages/AdminFeedbackpage";
import AdminUserpage from "./Pages/AdminUserpage";
import Adminpage from "./Pages/Adminpage";
import AdminApplicationpage from "./Pages/AdminApplicationpage";
import AdminTrackpage from "./Pages/AdminTrackpage";
import Testpage from "./Pages/Testpage";
import Quiz1 from "./Components/Quiz_1";
import Quiz2 from "./Components/Quiz_2";
import Profilepage from "./Pages/Profilepage";
import AdminRegister from "./Pages/AdminRegister";

function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Login/>} />
        <Route path="/dashboard" element={<Home/>} />
        <Route path="/mock-test" element={<Testpage/>} />
        <Route path="/test-1" element={<Quiz1/>} />
        <Route path="/test-2" element={<Quiz2/>} />
        <Route path="/Register" element={<Register/>} />
        <Route path="/apply-job" element={<Jobpage/>} />
        <Route path="/track-application" element={<ApplicationTrackerpage/>} />
        <Route path="/photo-gallery" element={<Photopage/>} />
        <Route path="/live-updates" element={<LiveUpdatesPage/>} />
        <Route path="/placed-students" element={<PlacedStudentspage/>} />
        <Route path="/feedback" element={<Feedbackpage/>} />
        <Route path="/update-profile" element={<Profilepage/>} />

        <Route path="/admin" element={<Adminpage/>} />
        <Route path="/admin/register" element={<AdminRegister/>} />
        <Route path="/admin/job" element={<AdminJobpage/>} />
        <Route path="/admin/photo" element={<AdminPhotopage/>} />
        <Route path="/admin/updates" element={<AdminUpdatespage/>} />
        <Route path="/admin/students" element={<AdminStudentpage/>} />
        <Route path="/admin/feedback" element={<AdminFeedbackpage/>} />
        <Route path="/admin/users" element={<AdminUserpage/>} />
        <Route path="/admin/application" element={<AdminApplicationpage/>} />
        <Route path="/admin/tracker" element={<AdminTrackpage/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
