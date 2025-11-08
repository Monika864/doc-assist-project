// src/components/TopNavMain.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import "../styles/TopNav.css";
import "../styles/MainPage.css";

const TopNavMain = ({ onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { notifications, stats } = useAppContext();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const userMenuRef = useRef(null);
  const notificationRef = useRef(null);

  const userName = localStorage.getItem('userFirstName') || 'User';
  const userEmail = localStorage.getItem('userEmail') || 'user@example.com';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      localStorage.setItem("auth", "false");
      localStorage.removeItem("userType");
      localStorage.removeItem("adminEmail");
      localStorage.removeItem("currentUserEmail");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userFirstName");
      localStorage.removeItem("userLastName");
      localStorage.removeItem("authToken");
      window.location.href = "/login";
    }
  };

  const isActiveLink = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="topnav-main">
      <div className="nav-left">
        <div className="logo">
          <span className="logo-icon">📋</span>
          DocAssist
        </div>
      </div>

      <nav className="nav-center">
        <Link to="/main/" className={`nav-link ${isActiveLink('/main/')}`}>
          <span className="nav-icon">🏠</span>
          Home
        </Link>
        <Link to="/main/schemes" className={`nav-link ${isActiveLink('/main/schemes')}`}>
          <span className="nav-icon">📊</span>
          Schemes
        </Link>
        <Link to="/main/locate" className={`nav-link ${isActiveLink('/main/locate')}`}>
          <span className="nav-icon">📍</span>
          Locate Services
        </Link>
        <Link to="/main/help" className={`nav-link ${isActiveLink('/main/help')}`}>
          <span className="nav-icon">❓</span>
          Help
        </Link>
        <Link to="/main/account" className={`nav-link ${isActiveLink('/main/account')}`}>
          <span className="nav-icon">👤</span>
          Account
        </Link>
      </nav>

      <div className="nav-right">
        <div className="notification-container" ref={notificationRef}>
          <button 
            className="notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <span className="notification-icon">🔔</span>
            {notifications.length > 0 && (
              <span className="notification-badge">{notifications.length}</span>
            )}
          </button>
          
          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h4>Notifications</h4>
                <button className="mark-all-read">Mark all read</button>
              </div>
              <div className="notification-list">
                {notifications.length === 0 ? (
                  <div className="notification-item empty">
                    <div className="notification-content">
                      <h5>No Notifications</h5>
                      <p>You're all caught up!</p>
                    </div>
                  </div>
                ) : (
                  notifications.slice(0, 5).map(notification => (
                    <div key={notification.id} className={`notification-item ${notification.type}`}>
                      <div className="notification-content">
                        <h5>{notification.title}</h5>
                        <p>{notification.message}</p>
                        <span className="notification-time">{notification.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="notification-footer">
                <Link to="/main/notifications">View All Notifications</Link>
              </div>
            </div>
          )}
        </div>

        <div className="user-menu-container" ref={userMenuRef}>
          <button 
            className="user-menu-btn"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div className="user-avatar">
              <span>{userName.charAt(0).toUpperCase()}</span>
            </div>
            <div className="user-info">
              <span className="user-name">{userName}</span>
              <span className="user-role">Citizen</span>
            </div>
            <span className="dropdown-arrow">▼</span>
          </button>

          {showUserMenu && (
            <div className="user-dropdown">
              <div className="user-dropdown-header">
                <div className="user-avatar-large">
                  <span>{userName.charAt(0).toUpperCase()}</span>
                </div>
                <div className="user-details">
                  <h4>{userName}</h4>
                  <p>{userEmail}</p>
                </div>
              </div>
              
              <div className="user-dropdown-menu">
                <Link to="/main/profile" className="dropdown-item">
                  <span className="dropdown-icon">👤</span>
                  My Profile
                </Link>
                <Link to="/main/account" className="dropdown-item">
                  <span className="dropdown-icon">⚙️</span>
                  Account Settings
                </Link>
                <Link to="/main/documents" className="dropdown-item">
                  <span className="dropdown-icon">📄</span>
                  My Documents
                </Link>
                <Link to="/main/tracking" className="dropdown-item">
                  <span className="dropdown-icon">📊</span>
                  Application Status
                </Link>
                <Link to="/main/payments" className="dropdown-item">
                  <span className="dropdown-icon">💳</span>
                  Payment History
                </Link>
                <div className="dropdown-divider"></div>
                <Link to="/main/help" className="dropdown-item">
                  <span className="dropdown-icon">❓</span>
                  Help & Support
                </Link>
                <Link to="/main/feedback" className="dropdown-item">
                  <span className="dropdown-icon">💬</span>
                  Send Feedback
                </Link>
                <div className="dropdown-divider"></div>
                <button onClick={handleLogout} className="dropdown-item logout-item">
                  <span className="dropdown-icon">🚪</span>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNavMain;