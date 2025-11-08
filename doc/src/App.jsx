import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Context
import { AppProvider, useAppContext } from "./context/AppContext";

// Components
import TopNav from "./components/TopNav";

// Pages
import Landing from "./pages/Landing";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Contact from "./pages/Contact";
import MainPage from "./pages/MainPage";
import AdminDashboard from "./pages/AdminDashboard";

// Inner App component that uses the context
const AppContent = () => {
  const { clearUserData } = useAppContext();

  // Initialize auth state from localStorage so it persists across refreshes
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      const authStatus = localStorage.getItem("auth") === "true";
      const userEmail = localStorage.getItem("currentUserEmail");
      const adminEmail = localStorage.getItem("adminEmail");
      
      // Check if we have valid user session data
      if (authStatus && (userEmail || adminEmail)) {
        return true;
      }
      return false;
    } catch (_) {
      return false;
    }
  });

  // Initialize user type state
  const [userType, setUserType] = useState(() => {
    try {
      const storedUserType = localStorage.getItem("userType");
      if (storedUserType === "admin" || storedUserType === "user") {
        return storedUserType;
      }
      return "user";
    } catch (_) {
      return "user";
    }
  });

  const handleLogout = () => {
    // Clear user data first
    clearUserData();
    
    // Update authentication state
    setIsAuthenticated(false);
    setUserType("user");
    
    try {
      // Clear all localStorage data
      localStorage.setItem("auth", "false");
      localStorage.removeItem("userType");
      localStorage.removeItem("adminEmail");
      localStorage.removeItem("currentUserEmail");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userFirstName");
      localStorage.removeItem("userLastName");
      localStorage.removeItem("authToken");
      
      // Trigger user data reload
      window.dispatchEvent(new Event('userChanged'));
      
      // Force redirect to login
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
      // Force redirect even if there's an error
      window.location.href = "/login";
    }
  };

  // Update user type when authentication changes
  const handleAuthChange = (authStatus, type = "user") => {
    setIsAuthenticated(authStatus);
    setUserType(type);
    try {
      localStorage.setItem("auth", authStatus.toString());
      localStorage.setItem("userType", type);
      
      // Store session info for persistence
      if (authStatus && type === "user") {
        const userEmail = localStorage.getItem("userEmail");
        if (userEmail) {
          localStorage.setItem("currentUserEmail", userEmail);
        }
      } else if (authStatus && type === "admin") {
        const adminEmail = localStorage.getItem("adminEmail");
        if (adminEmail) {
          localStorage.setItem("adminEmail", adminEmail);
        }
      }
    } catch (_) {}
  };

  // Private Route Wrapper for Users
  const PrivateRoute = ({ children }) => {
    return isAuthenticated && userType === "user" ? children : <Navigate to="/login" replace />;
  };

  // Admin Route Wrapper
  const AdminRoute = ({ children }) => {
    return isAuthenticated && userType === "admin" ? children : <Navigate to="/login" replace />;
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<><TopNav isAuthenticated={isAuthenticated} onLogout={handleLogout} /><Landing /></>} />
        <Route path="/about" element={<><TopNav isAuthenticated={isAuthenticated} onLogout={handleLogout} /><About /></>} />
        <Route path="/contact" element={<><TopNav isAuthenticated={isAuthenticated} onLogout={handleLogout} /><Contact /></>} />
        <Route path="/login" element={<><TopNav isAuthenticated={isAuthenticated} onLogout={handleLogout} /><Login setAuth={handleAuthChange} /></>} />
        <Route path="/signup" element={<><TopNav isAuthenticated={isAuthenticated} onLogout={handleLogout} /><Signup /></>} />

        {/* Protected User Routes */}
        <Route path="/main/*" element={<PrivateRoute><MainPage onLogout={handleLogout} /></PrivateRoute>} />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

        {/* Redirect Routes */}
        <Route 
          path="/home" 
          element={
            isAuthenticated ? (
              userType === "admin" ? 
              <Navigate to="/admin" replace /> : 
              <Navigate to="/main" replace />
            ) : <Navigate to="/login" replace />
          } 
        />

        {/* Fallback */}
        <Route
          path="*"
          element={
            <h1 style={{ textAlign: "center", marginTop: "50px" }}>
              404 - Page Not Found
            </h1>
          }
        />
      </Routes>
    </Router>
  );
};

// Main App component that provides the context
function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;