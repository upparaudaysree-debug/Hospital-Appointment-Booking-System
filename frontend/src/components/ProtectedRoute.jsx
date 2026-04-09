import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const patient = JSON.parse(localStorage.getItem("patient"));

  if (!patient) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;