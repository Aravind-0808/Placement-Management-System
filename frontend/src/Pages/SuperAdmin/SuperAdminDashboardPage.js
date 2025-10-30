import NavBar from "../../Components/Shared/Navbar";
import SuperAdminDashboard from "../../Components/SuperAdmin/SuperAdminDashboard";

function SuperAdminDashboardPage() {
  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navigation Bar */}
      <NavBar />

      {/* Main Content Section */}
      <div className="d-flex flex-grow-1">
        {/* Dashboard Content */}
        <SuperAdminDashboard />
      </div>
    </div>
  );
}

export default SuperAdminDashboardPage;
