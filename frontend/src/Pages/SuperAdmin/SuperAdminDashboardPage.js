import Sidebar from "../../Components/Alumini/Sidebar";
import NavBar from "../../Components/Shared/Navbar";
import SuperAdminDashboard from "../../Components/SuperAdmin/SuperAdminDashboard";

function SuperAdminDashboardPage() {

  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navigation Bar */}
      <NavBar />

      {/* Main Content Section */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <Sidebar/>

        {/* Page Content - 3x3 Cards */}
        <div className="flex-grow-1 p-3">
          <SuperAdminDashboard/>
        </div>
      </div>
    </div>
  );
}

export default SuperAdminDashboardPage;
