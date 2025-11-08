import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useAppContext } from "../context/AppContext";
import "../styles/login.css";

const Login = ({ setAuth }) => {
  const { clearUserData } = useAppContext(); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("user");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [step, setStep] = useState(1); // 1: email verification, 2: password reset
  const [isLoading, setIsLoading] = useState(false);
  const [validatedEmail, setValidatedEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!email.trim() || !password.trim()) {
      alert("Please enter both email and password");
      return;
    }

    setIsLoading(true);
    
    if (userType === "admin") {
      // Admin login logic
      const adminEmail = "231fa04827@gmail.com";
      const adminPassword = localStorage.getItem("adminPassword") || "monikathota22"; // Default password
      
      if (email.trim().toLowerCase() !== adminEmail.toLowerCase()) {
        alert("Invalid admin email!");
        setIsLoading(false);
        return;
      }
      
      if (password !== adminPassword) {
        alert("Invalid admin password!");
        setIsLoading(false);
        return;
      }
      
      // Set admin authentication
      setAuth(true, "admin");
      localStorage.setItem("adminEmail", adminEmail);
      localStorage.setItem("auth", "true");
      localStorage.setItem("userType", "admin");
      alert("Admin login successful!");
      window.dispatchEvent(new Event('userChanged'));
      navigate("/admin");
      setIsLoading(false);
      return;
    }

    // User login logic - validate against database
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email: email.trim(),
        password,
      });

      if (res.data && res.data.user) {
        // Store user data
        localStorage.setItem("userEmail", res.data.user.email);
        localStorage.setItem("userFirstName", res.data.user.firstName);
        localStorage.setItem("userLastName", res.data.user.lastName);
        localStorage.setItem("currentUserEmail", res.data.user.email);
        localStorage.setItem("auth", "true");
        localStorage.setItem("userType", "user");
        localStorage.setItem("authToken", res.data.token);
        
        setAuth(true, "user");
        alert(`Welcome back, ${res.data.user.firstName}! Login successful!`);
        window.dispatchEvent(new Event('userChanged')); 
        navigate("/main");
      }
    } catch (err) {
      console.error("Login error:", err);
      const errorMessage = err.response?.data?.msg || "Login failed. Please try again.";
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setShowForgotPassword(true);
    setStep(1);
    setValidatedEmail("");
  };

  const sendVerificationCode = async () => {
    // Validate email input
    if (!email || email.trim() === "") {
      alert("Please enter your email address");
      return;
    }

    setIsLoading(true);

    try {
      // First validate the email exists in our system
      const validationRes = await axios.post("http://localhost:5000/api/auth/validate-email", {
        email: email.trim(),
        userType: userType
      });

      if (validationRes.data.isValid) {
        setValidatedEmail(email.trim());
        
        // Generate a verification code
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        localStorage.setItem("tempVerificationCode", code);
        localStorage.setItem("codeGeneratedTime", Date.now().toString());
        
        // Send email via backend API
        const emailRes = await axios.post('http://localhost:5000/api/send-verification-code', {
          email: email.trim(),
          code: code,
          userType: userType
        });

        if (emailRes.data.success) {
          alert(`✅ Verification code sent successfully to ${email}!\n\nPlease check your email inbox (and spam folder) for the verification code.`);
          setStep(2);
        } else {
          throw new Error('Failed to send verification code');
        }
      }
    } catch (error) {
      console.error("Forgot password error:", error);
      const errorMessage = error.response?.data?.msg || "Unable to process forgot password request. Please try again.";
      alert(errorMessage);
      
      // Clean up on error
      localStorage.removeItem("tempVerificationCode");
      localStorage.removeItem("codeGeneratedTime");
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async () => {
    const storedCode = localStorage.getItem("tempVerificationCode");
    const codeGeneratedTime = localStorage.getItem("codeGeneratedTime");
    
    // Check if code has expired (10 minutes)
    if (codeGeneratedTime) {
      const timeElapsed = Date.now() - parseInt(codeGeneratedTime);
      const tenMinutes = 10 * 60 * 1000; // 10 minutes in milliseconds
      
      if (timeElapsed > tenMinutes) {
        alert("⏰ Verification code has expired. Please request a new one.");
        localStorage.removeItem("tempVerificationCode");
        localStorage.removeItem("codeGeneratedTime");
        setStep(1);
        return;
      }
    }
    
    if (verificationCode !== storedCode) {
      alert("❌ Invalid verification code. Please check your email and try again.");
      return;
    }
    
    if (newPassword !== confirmPassword) {
      alert("❌ Passwords do not match");
      return;
    }
    
    if (newPassword.length < 6) {
      alert("❌ Password must be at least 6 characters long");
      return;
    }

    setIsLoading(true);
    
    try {
      if (userType === "admin") {
        // Update admin password in localStorage
        localStorage.setItem("adminPassword", newPassword);
        alert("✅ Admin password updated successfully!");
      } else {
        // Update user password in database
        const res = await axios.post("http://localhost:5000/api/auth/reset-password", {
          email: validatedEmail,
          newPassword: newPassword,
          userType: userType
        });
        
        alert(res.data.msg);
      }
      
      // Clean up
      localStorage.removeItem("tempVerificationCode");
      localStorage.removeItem("codeGeneratedTime");
      
      setShowForgotPassword(false);
      setStep(1);
      setNewPassword("");
      setConfirmPassword("");
      setVerificationCode("");
      setValidatedEmail("");
    } catch (error) {
      console.error("Password reset error:", error);
      const errorMessage = error.response?.data?.msg || "Failed to reset password. Please try again.";
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const closeForgotPassword = () => {
    setShowForgotPassword(false);
    setStep(1);
    setNewPassword("");
    setConfirmPassword("");
    setVerificationCode("");
    setValidatedEmail("");
    localStorage.removeItem("tempVerificationCode");
    localStorage.removeItem("codeGeneratedTime");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>DocAssist Login</h2>

        <form onSubmit={handleLogin} className="auth-form">
          {/* User Type Selection */}
          <div className="user-type-selection" style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="radio"
                  value="user"
                  checked={userType === "user"}
                  onChange={(e) => setUserType(e.target.value)}
                  style={{ marginRight: '0.5rem' }}
                  disabled={isLoading}
                />
                👤 User
              </label>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="radio"
                  value="admin"
                  checked={userType === "admin"}
                  onChange={(e) => setUserType(e.target.value)}
                  style={{ marginRight: '0.5rem' }}
                  disabled={isLoading}
                />
                🛡️ Admin
              </label>
            </div>
          </div>

          <input
            type="email"
            placeholder={userType === "admin" ? "Admin Email" : "Enter Email"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />

          <input
            type="password"
            placeholder={userType === "admin" ? "Admin Password" : "Enter Password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />

          <button type="submit" className="auth-btn" disabled={isLoading}>
            {isLoading ? "Logging in..." : (userType === "admin" ? "Admin Login" : "Login")}
          </button>
        </form>

        {/* Forgot Password Link */}
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button 
            type="button"
            onClick={handleForgotPassword}
            disabled={isLoading}
            style={{
              background: 'none',
              border: 'none',
              color: '#6366f1',
              textDecoration: 'underline',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontSize: '0.9rem',
              opacity: isLoading ? 0.5 : 1
            }}
          >
            Forgot {userType === "admin" ? "Admin" : "User"} Password?
          </button>
        </div>

        {/* Sign Up Link Below - Only show for users */}
        {userType === "user" && (
          <p className="signup-link">
            Don't have an account?{" "}
            <a href="/signup">Sign Up</a>
          </p>
        )}
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{
            background: 'white', borderRadius: '16px', padding: '2rem',
            maxWidth: '400px', width: '90%'
          }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#1e293b', textAlign: 'center' }}>
              Reset {userType === "admin" ? "Admin" : "User"} Password
            </h3>
            
            {step === 1 ? (
              <div>
                <p style={{ marginBottom: '1rem', color: '#64748b' }}>
                  Enter your {userType === "admin" ? "admin" : "registered"} email to receive a verification code:
                </p>
                <input
                  type="email"
                  placeholder={userType === "admin" ? "Admin Email (231fa04827@gmail.com)" : "Registered Email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    borderRadius: '8px', 
                    border: '2px solid #e0e0e0',
                    marginBottom: '1rem',
                    opacity: isLoading ? 0.5 : 1
                  }}
                />
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    onClick={closeForgotPassword}
                    disabled={isLoading}
                    style={{ 
                      background: '#6b7280', 
                      color: 'white', 
                      border: 'none', 
                      padding: '0.75rem 1.5rem', 
                      borderRadius: '8px', 
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      flex: 1,
                      opacity: isLoading ? 0.5 : 1
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={sendVerificationCode}
                    disabled={isLoading}
                    style={{ 
                      background: 'linear-gradient(45deg, #6366f1, #4f46e5)', 
                      color: 'white', 
                      border: 'none', 
                      padding: '0.75rem 1.5rem', 
                      borderRadius: '8px', 
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      flex: 1,
                      opacity: isLoading ? 0.5 : 1
                    }}
                  >
                    {isLoading ? "Sending..." : "Send Code"}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p style={{ marginBottom: '1rem', color: '#64748b' }}>
                  Enter the verification code sent to <strong>{validatedEmail}</strong> and your new password:
                </p>
                <input
                  type="text"
                  placeholder="Verification Code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  disabled={isLoading}
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    borderRadius: '8px', 
                    border: '2px solid #e0e0e0',
                    marginBottom: '1rem',
                    opacity: isLoading ? 0.5 : 1
                  }}
                />
                <input
                  type="password"
                  placeholder="New Password (min 6 characters)"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  disabled={isLoading}
                  minLength="6"
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    borderRadius: '8px', 
                    border: '2px solid #e0e0e0',
                    marginBottom: '1rem',
                    opacity: isLoading ? 0.5 : 1
                  }}
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isLoading}
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    borderRadius: '8px', 
                    border: '2px solid #e0e0e0',
                    marginBottom: '1rem',
                    opacity: isLoading ? 0.5 : 1
                  }}
                />
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    onClick={closeForgotPassword}
                    disabled={isLoading}
                    style={{ 
                      background: '#6b7280', 
                      color: 'white', 
                      border: 'none', 
                      padding: '0.75rem 1.5rem', 
                      borderRadius: '8px', 
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      flex: 1,
                      opacity: isLoading ? 0.5 : 1
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={resetPassword}
                    disabled={isLoading}
                    style={{ 
                      background: 'linear-gradient(45deg, #10b981, #059669)', 
                      color: 'white', 
                      border: 'none', 
                      padding: '0.75rem 1.5rem', 
                      borderRadius: '8px', 
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      flex: 1,
                      opacity: isLoading ? 0.5 : 1
                    }}
                  >
                    {isLoading ? "Resetting..." : "Reset Password"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;