import { Link, useNavigate } from "react-router-dom";
import {
  FaUserMd,
  FaCalendarCheck,
  FaUser,
  FaSignOutAlt,
  FaClipboardList,
  FaHome,
  FaUserShield
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();
  const patient = JSON.parse(localStorage.getItem("patient"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  const handlePatientLogout = () => {
    localStorage.removeItem("patient");
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/");
    window.location.reload();
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("admin");
    alert("Admin logged out successfully");
    navigate("/admin");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <h2 className="logo">🏥 Hospital Appointment Booking System</h2>

      <div className="nav-right">
        {patient && (
          <span className="welcome-text">Welcome, {patient.name}</span>
        )}

        {admin && (
          <span className="welcome-text">Welcome, Admin</span>
        )}

        <div className="nav-links">
          {!patient && !admin ? (
            <>
              <Link to="/"><FaHome /> Home</Link>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
              <Link to="/admin"><FaUserShield /> Admin</Link>
            </>
          ) : patient ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/doctors"><FaUserMd /> Doctors</Link>
              <Link to="/book"><FaCalendarCheck /> Book Appointment</Link>
              <Link to="/appointments"><FaClipboardList /> My Appointments</Link>
              <Link to="/profile"><FaUser /> Profile</Link>
              <button className="logout-btn" onClick={handlePatientLogout}>
                <FaSignOutAlt /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/admin/dashboard"><FaUserShield /> Admin Dashboard</Link>
              <Link to="/admin/doctors"><FaUserMd /> Manage Doctors</Link>
              <button className="logout-btn" onClick={handleAdminLogout}>
                <FaSignOutAlt /> Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;