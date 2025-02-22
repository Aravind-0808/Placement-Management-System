import FeedbackForm from "../Components/FeedbackForm";
import NavBar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
function Feedbackpage() {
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
          <FeedbackForm/>
        </div>
      </div>
    </div>
  );
}
export default Feedbackpage;
