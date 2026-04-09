import { useEffect, useState } from "react";
import axios from "axios";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  const patient = JSON.parse(localStorage.getItem("patient"));

  const fetchAppointments = async () => {
    try {
      if (!patient) return;

      const res = await axios.get(
        `http://localhost:5000/api/appointments/${patient.email}`
      );

      setAppointments(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const cancelAppointment = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/appointments/cancel/${id}`
      );

      alert(res.data.message);
      fetchAppointments();
    } catch (error) {
      console.log(error);
      alert("Failed to cancel appointment");
    }
  };

  const getStatusClass = (status) => {
    if (status === "Approved") return "status-approved";
    if (status === "Rejected") return "status-rejected";
    if (status === "Cancelled") return "status-cancelled";
    return "status-booked";
  };

  return (
    <div className="page-card">
      <h1>My Appointments</h1>

      {appointments.length === 0 ? (
        <p>No appointments booked.</p>
      ) : (
        appointments.map((appointment) => (
          <div key={appointment._id} className="appointment-card">
            <p><strong>Patient:</strong> {appointment.patientName}</p>
            <p><strong>Doctor:</strong> {appointment.doctorName}</p>
            <p><strong>Date:</strong> {appointment.date}</p>
            <p><strong>Time:</strong> {appointment.time}</p>
            <p><strong>Reason:</strong> {appointment.reason}</p>

            <p>
              <strong>Status:</strong>{" "}
              <span className={getStatusClass(appointment.status)}>
                {appointment.status}
              </span>
            </p>

            {appointment.status === "Booked" && (
              <button onClick={() => cancelAppointment(appointment._id)}>
                Cancel Appointment
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MyAppointments;