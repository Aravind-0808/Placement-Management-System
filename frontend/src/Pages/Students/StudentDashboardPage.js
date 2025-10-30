import NavBar from "../../Components/Shared/Navbar";
import StudentDashboard from "../../Components/Students/StudentDashboard";

function StudentDashboardPage() {
  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navigation Bar */}
      <NavBar />

      {/* Main Content Section */}
      <div className="d-flex flex-grow-1">
        {/* Dashboard Content */}
        <StudentDashboard />
      </div>
    </div>
  );
}

export default StudentDashboardPage;
