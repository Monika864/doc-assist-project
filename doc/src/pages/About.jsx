import React from "react";
import "../styles/About.css";

const AboutUs = () => {
  return (
    <section className="about-section">
      <div className="about-content">
        <h1 className="about-title">About <span>DocAssist</span></h1>
        <p className="about-text">
          DocAssist is a secure, multilingual, and AI-powered platform designed to simplify 
          access to government services. Our platform helps citizens upload, verify, and track 
          their documents effortlessly.
        </p>
        <p className="about-text">
          Our mission is to make government services more transparent, faster, and accessible 
          to everyone.
        </p>
        <button className="about-btn">Learn More</button>
      </div>
    </section>
  );
};

export default AboutUs;
