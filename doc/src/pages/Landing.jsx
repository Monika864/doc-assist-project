import React from "react";
import { Link } from "react-router-dom";
import "../styles/Landing.css";


const Landing = () => {
  return (
    <div className="landing-container">
     

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Welcome to <span>DocAssist</span>
          </h1>
          <p>
            A unified, secure, multilingual and AI-powered platform for all government services.  
            Upload, verify, and track your documents with ease.
          </p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn primary">Get Started</Link>
            <Link to="/login" className="btn secondary">Login</Link>
          </div>
        </div>
        <div className="hero-img">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPIUwfhG1TJm4yYZXGtTmKog6cC-ebXAK1sw&s"
            alt="Government Services Illustration"
          />
        </div>
      </section>

     {/* Features Section */}
<section className="features">
  <h2>Why Choose DocAssist?</h2>
  <p className="features-subtitle">
    Explore the powerful features designed to simplify your access to government services.
  </p>
  <div className="feature-grid">
    <div className="feature-card">
      <i className="ri-robot-2-line icon"></i>
      <h3>AI Assistance</h3>
      <p>
        Get instant help with our <b>AI-powered chatbot</b> and <b>voice assistant</b>.  
        Supports <b>multilingual translation</b> for accessibility.
      </p>
    </div>
    <div className="feature-card">
      <i className="ri-file-lock-line icon"></i>
      <h3>Document Vault</h3>
      <p>
        Store all your documents in a <b>secure digital locker</b>.  
        Auto-fill forms using OCR and receive <b>expiry reminders</b>.
      </p>
    </div>
    <div className="feature-card">
      <i className="ri-search-eye-line icon"></i>
      <h3>Eligibility Checker</h3>
      <p>
        Get <b>AI-driven recommendations</b> for government schemes,  
        personalized based on your profile and documents.
      </p>
    </div>
    <div className="feature-card">
      <i className="ri-timer-line icon"></i>
      <h3>Tracking</h3>
      <p>
        Stay updated with <b>real-time tracking</b>,  
        digital signatures, and instant notifications.
      </p>
    </div>
    <div className="feature-card">
      <i className="ri-bank-card-line icon"></i>
      <h3>Payments</h3>
      <p>
        Pay securely via <b>UPI</b> or <b>credit/debit card</b>.  
        Get instant <b>digital receipts</b> for transparency.
      </p>
    </div>
    <div className="feature-card">
      <i className="ri-feedback-line icon"></i>
      <h3>Feedback & Transparency</h3>
      <p>
        Share your <b>feedback</b>, check service <b>ratings</b>,  
        and improve <b>government accountability</b>.
      </p>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 DocAssist. All Rights Reserved.</p>
        <div className="footer-links">
          <Link to="#">Privacy Policy</Link> | 
          <Link to="#">Terms of Service</Link> | 
          <Link to="/contact">Contact Us</Link>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
