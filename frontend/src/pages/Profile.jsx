function Profile() {
  const patient = JSON.parse(localStorage.getItem("patient"));

  if (!patient) {
    return (
      <div className="page-card">
        <h1>Patient Profile</h1>
        <p>No patient details found. Please register or login.</p>
      </div>
    );
  }

  return (
    <div className="page-card">
      <h1>Patient Profile</h1>

      <div className="profile-card">
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Email:</strong> {patient.email}</p>
        <p><strong>Phone:</strong> {patient.phone}</p>
      </div>
    </div>
  );
}

export default Profile;