import { useNavigate } from "react-router-dom";
import { FaUserMd, FaCalendarCheck, FaNotesMedical, FaUser } from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="page-card">
      <h1>Patient Dashboard</h1>

      <div className="dashboard-grid">
        <div className="dashboard-box" onClick={() => navigate("/doctors")}>
          <FaUserMd size={40} color="#0b5ed7" />
          <h3>View Doctors</h3>
          <p>Check available doctors and their specializations.</p>
        </div>

        <div className="dashboard-box" onClick={() => navigate("/book")}>
          <FaCalendarCheck size={40} color="#0b5ed7" />
          <h3>Book Appointment</h3>
          <p>Choose a doctor, date and time.</p>
        </div>

        <div className="dashboard-box" onClick={() => navigate("/appointments")}>
          <FaNotesMedical size={40} color="#0b5ed7" />
          <h3>My Appointments</h3>
          <p>See your booked appointments.</p>
        </div>

        <div className="dashboard-box" onClick={() => navigate("/profile")}>
          <FaUser size={40} color="#0b5ed7" />
          <h3>Profile</h3>
          <p>View your patient details.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;