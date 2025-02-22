import AdminSidebar from "../Components/AdminSidebar";
import ApplicationTracker from "../Components/ApplicationTracker";
import NavBar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
function ApplicationTrackerpage() {
  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navigation Bar */}
      <NavBar />

      {/* Main Content Section */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <AdminSidebar />

        {/* Page Content - 3x3 Cards */}
        <div className="flex-grow-1 p-3">
          <ApplicationTracker/>
        </div>
      </div>
    </div>
  );
}
export default ApplicationTrackerpage;
