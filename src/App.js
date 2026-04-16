import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Auth
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminFlights from "./pages/admin/AdminFlights";
import Users from "./pages/admin/Users";

// Employee
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import ManageBookings from "./pages/employee/ManageBookings"; // ✅ Naya Import

// Passenger
import PassengerDashboard from "./pages/passenger/PassengerDashboard";
import Flights from "./pages/passenger/Flights";
import Booking from "./pages/passenger/Booking";

// Common
import Contact from "./pages/Contact"; 
import ProtectedRoute from "./routes/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/login" />} />
          
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* --- ADMIN ROUTES --- */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/flights"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminFlights />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Users />
              </ProtectedRoute>
            }
          />

          {/* --- EMPLOYEE ROUTES --- */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />
          {/* ✅ NAYA ROUTE: MANAGE BOOKINGS */}
          <Route
            path="/employee/manage-bookings"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <ManageBookings />
              </ProtectedRoute>
            }
          />

          {/* --- PASSENGER ROUTES --- */}
          <Route
            path="/passenger"
            element={
              <ProtectedRoute allowedRoles={["passenger"]}>
                <PassengerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/flights"
            element={
              <ProtectedRoute allowedRoles={["passenger", "employee"]}>
                <Flights />
              </ProtectedRoute>
            }
          />
          <Route
            path="/booking"
            element={
              <ProtectedRoute allowedRoles={["passenger", "admin"]}>
                <Booking />
              </ProtectedRoute>
            }
          />

          {/* COMMON CONTACT ROUTE */}
          <Route
            path="/contact"
            element={
              <ProtectedRoute allowedRoles={["admin", "employee", "passenger"]}>
                <Contact />
              </ProtectedRoute>
            }
          />

          {/* Catch-all route */}
          <Route path="*" element={<div className="p-10 text-center font-bold">404 - Page Not Found</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;