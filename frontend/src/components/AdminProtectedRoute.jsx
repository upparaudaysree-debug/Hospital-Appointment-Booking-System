import { Navigate } from "react-router-dom";

function AdminProtectedRoute({ children }) {
  const admin = JSON.parse(localStorage.getItem("admin"));

  if (!admin) {
    return <Navigate to="/admin" />;
  }

  return children;
}

export default AdminProtectedRoute;