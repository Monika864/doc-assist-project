// src/components/TopNav.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles/TopNav.css";

const TopNav = ({ isAuthenticated = false, onLogout = () => {} }) => {
  return (
    <header className="topnav">
      <div className="logo">
        <img
          src="https://www.taxscan.in/wp-content/uploads/2024/08/DGFT-UDIN-Unique-Document-Identification-Number-Verify-DGFT-licences-using-UDIN-DGFT-certificates-DGFT-Trade-notice-taxscan.jpg"
          alt="DocAssist Logo"
        />
        <span>DocAssist</span>
      </div>
      <nav>
        <Link to="/"><i className="ri-home-4-line"></i> Home</Link>
        <Link to="/about"><i className="ri-information-line"></i> About Us</Link>
        <Link to="/contact"><i className="ri-customer-service-2-line"></i> Contact Us</Link>
        {isAuthenticated ? (
          <button type="button" className="btn" onClick={onLogout}>Logout</button>
        ) : (
          <>
            <Link to="/login" className="btn">Login</Link>
            <Link to="/signup" className="btn signup">Sign Up</Link>
          </>
        )}
      </nav> 
    </header>
  );
};

export default TopNav;
