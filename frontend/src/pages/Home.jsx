import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-overlay">
        <h1>🏥 Hospital Appointment Booking System</h1>

        <p>
          Book doctor appointments online, view available doctors,
          manage your profile and track your appointments easily.
        </p>

        <div className="home-buttons">
          <button onClick={() => navigate("/register")}>Register</button>
          <button onClick={() => navigate("/login")}>Login</button>
        </div>
      </div>
    </div>
  );
}

export default Home;