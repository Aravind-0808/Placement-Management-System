import NavBar from "../Components/Navbar";
import PlacedStudents from "../Components/PlacedStudents";
import Sidebar from "../Components/Sidebar";

function PlacedStudentspage() {
  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navigation Bar */}
      <NavBar />

      {/* Main Content Section */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Page Content - 3x3 Cards */}
        <div className="flex-grow-1 p-3">
          <PlacedStudents />
        </div>
      </div>
    </div>
  );
}

export default PlacedStudentspage;
