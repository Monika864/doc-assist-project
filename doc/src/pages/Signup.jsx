import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [age, setAge] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Calculate age from date of birth
  const calculateAge = (dob) => {
    if (!dob) return null;
    const today = new Date();
    const birthDate = new Date(dob);
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }
    
    return calculatedAge;
  };

  // Handle date of birth change
  const handleDateOfBirthChange = (e) => {
    const dob = e.target.value;
    setDateOfBirth(dob);
    const calculatedAge = calculateAge(dob);
    setAge(calculatedAge);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim() || !dateOfBirth) {
      alert("Please fill in all fields");
      return;
    }
    
    // Age validation
    if (age === null) {
      alert("Please enter your date of birth");
      return;
    }
    
    if (age < 18) {
      alert("You must be 18 years or older to create an account. Users under 18 must be added to a parent's family account.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }

    setIsLoading(true);

    try {
      // Send complete user data to the backend API
      const res = await axios.post("http://localhost:5000/api/auth/signup", {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        password,
        dateOfBirth
      });

      // Show the success message from the backend
      alert(res.data.msg);

      // Clear form
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setDateOfBirth("");
      setAge(null);

      // Redirect to login page
      navigate("/login");
    } catch (err) {
      console.error("Signup error:", err);
      // Display the specific error message from the backend if available
      const errorMessage = err.response?.data?.msg || "An error occurred during signup. Please try again.";
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>DocAssist - Signup</h2>
        <form onSubmit={handleSignup} className="auth-form">
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            disabled={isLoading}
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            disabled={isLoading}
          />
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />
          <input
            type="password"
            placeholder="Enter Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength="6"
            disabled={isLoading}
          />
          
          {/* Date of Birth with Age Display */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ flex: 1 }}>
              <input
                type="date"
                value={dateOfBirth}
                onChange={handleDateOfBirthChange}
                required
                disabled={isLoading}
                style={{ 
                  width: '100%', 
                  padding: '0.75rem', 
                  borderRadius: '8px', 
                  border: '2px solid #e0e0e0',
                  fontSize: '1rem'
                }}
              />
              <label style={{ 
                fontSize: '0.8rem', 
                color: '#666', 
                display: 'block', 
                marginTop: '0.25rem' 
              }}>
                Date of Birth
              </label>
            </div>
            {age !== null && (
              <div style={{ 
                padding: '0.75rem 1rem', 
                background: age >= 18 ? '#d1fae5' : '#fee2e2', 
                borderRadius: '8px',
                border: `2px solid ${age >= 18 ? '#10b981' : '#ef4444'}`,
                minWidth: '80px',
                textAlign: 'center'
              }}>
                <div style={{ 
                  fontWeight: '600', 
                  color: age >= 18 ? '#065f46' : '#991b1b',
                  fontSize: '1.1rem'
                }}>
                  {age}
                </div>
                <div style={{ 
                  fontSize: '0.7rem', 
                  color: age >= 18 ? '#065f46' : '#991b1b' 
                }}>
                  Age
                </div>
              </div>
            )}
          </div>

          {/* Age Eligibility Message */}
          {age !== null && (
            <div style={{ 
              padding: '0.75rem', 
              borderRadius: '8px',
              marginBottom: '1rem',
              background: age >= 18 ? '#d1fae5' : '#fee2e2',
              border: `1px solid ${age >= 18 ? '#10b981' : '#ef4444'}`,
              fontSize: '0.9rem'
            }}>
              {age >= 18 ? (
                <span style={{ color: '#065f46' }}>
                  ✅ Eligible to create individual account
                </span>
              ) : (
                <span style={{ color: '#991b1b' }}>
                  ❌ Must be 18+ for individual account. Contact parent for family account.
                </span>
              )}
            </div>
          )}

          <button 
            type="submit" 
            className="auth-btn"
            disabled={isLoading || (age !== null && age < 18)}
            style={{
              opacity: (isLoading || (age !== null && age < 18)) ? 0.5 : 1,
              cursor: (isLoading || (age !== null && age < 18)) ? 'not-allowed' : 'pointer'
            }}
          >
            {isLoading ? "Creating Account..." : "Signup"}
          </button>
        </form>
        <p className="signin-text">
          Already have an account? <a href="/login" className="signin-link">Sign In</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;