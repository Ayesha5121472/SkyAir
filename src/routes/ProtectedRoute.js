// src/routes/ProtectedRoute.js
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const role = localStorage.getItem("role");

  // 1. Agar user logged in nahi hai, toh login page par bhejo
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 2. Agar roles provide kiye gaye hain aur user ka role usme nahi hai
  // Hum .includes() use kar rahe hain taaki multple roles check ho sakein
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  // 3. Sab sahi hai toh component dikhao
  return children;
}