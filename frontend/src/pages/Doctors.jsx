import { FaUserMd } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Doctors() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctors");
        console.log("Doctors from backend:", res.data);
        setDoctors(res.data);
      } catch (error) {
        console.log(error);
        alert("Failed to fetch doctors");
      }
    };

    fetchDoctors();
  }, []);

  const handleBookNow = (doctor) => {
    localStorage.setItem(
      "selectedDoctor",
      `${doctor.name} (${doctor.specialty})`
    );
    navigate("/book");
  };

  return (
    <div className="page-card">
      <h1>Doctors Profile</h1>

      <div className="doctor-list">
        {doctors.length === 0 ? (
          <p>No doctors found.</p>
        ) : (
          doctors.map((doctor) => (
            <div key={doctor._id} className="doctor-card">
              <FaUserMd size={45} color="#0b5ed7" />
              <h3>{doctor.name}</h3>
              <p><strong>Specialist:</strong> {doctor.specialty}</p>
              <p><strong>Experience:</strong> {doctor.experience}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    doctor.availability === "Available"
                      ? "status-approved"
                      : "status-rejected"
                  }
                >
                  ({doctor.availability})
                </span>
              </p>

              <button
                className="book-now-btn"
                onClick={() => handleBookNow(doctor)}
              >
                Book Now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Doctors;