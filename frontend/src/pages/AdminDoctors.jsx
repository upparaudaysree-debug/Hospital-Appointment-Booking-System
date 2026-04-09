import { useEffect, useState } from "react";
import axios from "axios";

function AdminDoctors() {
  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    experience: "",
    availability: "Available"
  });

  const [doctors, setDoctors] = useState([]);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch doctors");
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/doctors", formData);
      alert(res.data.message);

      setFormData({
        name: "",
        specialty: "",
        experience: "",
        availability: "Available"
      });

      fetchDoctors();
    } catch (error) {
      console.log(error);
      alert("Failed to add doctor");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/doctors/${id}`);
      alert(res.data.message);
      fetchDoctors();
    } catch (error) {
      console.log(error);
      alert("Failed to remove doctor");
    }
  };

  return (
    <div className="page-card">
      <h1>Manage Doctors</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Doctor Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="specialty"
          placeholder="Specialty"
          value={formData.specialty}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="experience"
          placeholder="Experience (Example: 8 Years)"
          value={formData.experience}
          onChange={handleChange}
          required
        />

        <select
          name="availability"
          value={formData.availability}
          onChange={handleChange}
        >
          <option value="Available">Available</option>
          <option value="Not Available">Not Available</option>
        </select>

        <button type="submit">Add Doctor</button>
      </form>

      <h2 style={{ marginTop: "30px" }}>Doctor List</h2>

      {doctors.length === 0 ? (
        <p>No doctors found.</p>
      ) : (
        doctors.map((doctor) => (
          <div key={doctor._id} className="doctor-card">
            <h3>{doctor.name}</h3>
            <p><strong>Specialist:</strong> {doctor.specialty}</p>
            <p><strong>Experience:</strong> {doctor.experience}</p>
            <p><strong>Availability:</strong> {doctor.availability}</p>

            <button
              className="reject-btn"
              onClick={() => handleDelete(doctor._id)}
            >
              Remove Doctor
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDoctors;