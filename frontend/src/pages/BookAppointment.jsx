import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function BookAppointment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    doctorName: "",
    date: "",
    time: "",
    reason: ""
  });

  const [doctors, setDoctors] = useState([]);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctors");
        console.log("Doctors for booking:", res.data);
        setDoctors(res.data);
      } catch (error) {
        console.log(error);
        alert("Failed to fetch doctors");
      }
    };

    fetchDoctors();

    const selectedDoctor = localStorage.getItem("selectedDoctor");
    if (selectedDoctor) {
      setFormData((prev) => ({
        ...prev,
        doctorName: selectedDoctor
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "date") {
      const selectedDate = new Date(value);
      const currentDate = new Date();
      currentDate.setHours(0, 0, 0, 0);

      if (selectedDate < currentDate) {
        alert("Past dates are not allowed");
        return;
      }
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const patient = JSON.parse(localStorage.getItem("patient"));

    if (!patient) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const selectedDate = new Date(formData.date);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    if (selectedDate < currentDate) {
      alert("Past dates are not allowed");
      return;
    }

    const appointmentData = {
      patientName: patient.name,
      patientEmail: patient.email,
      doctorName: formData.doctorName,
      date: formData.date,
      time: formData.time,
      reason: formData.reason
    };

    try {
      const res = await axios.post(
        "http://localhost:5000/api/appointments/book",
        appointmentData
      );

      alert(res.data.message);

      localStorage.removeItem("selectedDoctor");

      setFormData({
        doctorName: "",
        date: "",
        time: "",
        reason: ""
      });

      navigate("/appointments");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to book appointment");
      console.log(error);
    }
  };

  return (
    <div className="page-card">
      <h1>Book Appointment</h1>

      <form className="form" onSubmit={handleSubmit}>
        <select
          name="doctorName"
          value={formData.doctorName}
          onChange={handleChange}
          required
        >
          <option value="">Select Doctor</option>
          {doctors.map((doctor) => (
            <option
              key={doctor._id}
              value={`${doctor.name} (${doctor.specialty})`}
            >
              {doctor.name} ({doctor.specialty}) ({doctor.availability})
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          min={today}
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <textarea
          name="reason"
          placeholder="Reason for Appointment"
          value={formData.reason}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
}

export default BookAppointment;