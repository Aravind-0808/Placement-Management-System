import NavBar from "../../Components/Shared/Navbar";
import AdminSidebar from "../../Components/SuperAdmin/AdminSidebar";
import JobTable from "../../Components/SuperAdmin/JobTable";
function SuperAdminJobpage() {
  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navigation Bar */}
      <NavBar />

      {/* Main Content Section */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <AdminSidebar />

        {/* Page Content */}
        <div className="flex-grow-1 p-3">
          <JobTable/>
        </div>
      </div>
    </div>
  );
}
export default SuperAdminJobpage;
