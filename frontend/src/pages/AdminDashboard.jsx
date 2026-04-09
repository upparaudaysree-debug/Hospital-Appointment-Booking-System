import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);

  const fetchAllAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/appointments");
      console.log("Appointments:", res.data);
      setAppointments(res.data);
    } catch (error) {
      console.log("Admin dashboard fetch error:", error);
      alert("Failed to fetch appointments");
    }
  };

  useEffect(() => {
    fetchAllAppointments();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/appointments/status/${id}`,
        { status }
      );

      alert(res.data.message);
      fetchAllAppointments();
    } catch (error) {
      console.log("Status update error:", error);
      alert("Failed to update appointment status");
    }
  };

  return (
    <div className="page-card">
      <h1>Admin Dashboard</h1>

      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        appointments.map((appointment) => (
          <div key={appointment._id} className="appointment-card">
            <p><strong>Patient:</strong> {appointment.patientName}</p>
            <p><strong>Email:</strong> {appointment.patientEmail}</p>
            <p><strong>Doctor:</strong> {appointment.doctorName}</p>
            <p><strong>Date:</strong> {appointment.date}</p>
            <p><strong>Time:</strong> {appointment.time}</p>
            <p><strong>Reason:</strong> {appointment.reason}</p>
            <p><strong>Status:</strong> {appointment.status}</p>

            <div className="admin-btn-group">
              <button
                className="approve-btn"
                onClick={() => updateStatus(appointment._id, "Approved")}
              >
                Approve
              </button>

              <button
                className="reject-btn"
                onClick={() => updateStatus(appointment._id, "Rejected")}
              >
                Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;