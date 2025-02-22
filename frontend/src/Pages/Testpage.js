import NavBar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import Test from "../Components/Test";
function Testpage() {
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
          <Test/>
        </div>
      </div>
    </div>
  );
}
export default Testpage;
