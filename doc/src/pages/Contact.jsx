import React, { useState } from "react";
import "../styles/Contact.css";

const Contact = () => {
  const [notification, setNotification] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show notification
    setNotification("✅ Message sent successfully!");

    // Hide notification after 3 seconds
    setTimeout(() => setNotification(""), 3000);
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Left Side: Info */}
        <div className="contact-info">
          <h2 className="contact-title">
            Get in <span>Touch</span>
          </h2>
          <p className="contact-desc">
            Have any questions or suggestions? We’d love to hear from you!  
            Fill out the form and we’ll get back to you as soon as possible.
          </p>

          <div className="info-details">
            <p><i className="fas fa-map-marker-alt"></i> Hyderabad, India</p>
            <p><i className="fas fa-envelope"></i> support@DocAssist.com</p>
            <p><i className="fas fa-phone"></i> +91 8096181550</p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="input-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="input-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="contact-btn">
              Send Message 🚀
            </button>
          </form>

          {/* ✅ Notification */}
          {notification && <div className="notification">{notification}</div>}
        </div>
      </div>

      {/* Help Section at Bottom */}
      <div className="contact-help">
        <h3>Need More Help?</h3>
        <p>
          📧 Email us at <span>sravanthivarikuti@gmail.com</span> <br />
          📞 Call our 24/7 support: <span>+91 7207412987</span>
        </p>
      </div>
    </section>
  );
};

export default Contact;
