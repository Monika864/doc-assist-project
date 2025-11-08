import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";

const router = express.Router();

// Calculate age from date of birth
const calculateAge = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { firstName, lastName, email, password, dateOfBirth } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !password || !dateOfBirth) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // Calculate age
    const age = calculateAge(dateOfBirth);
    
    // Age validation
    if (age < 18) {
      return res.status(400).json({ 
        msg: "You must be 18 years or older to create an account. Users under 18 must be added to a parent's family account." 
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ msg: "User with this email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = new User({ 
      firstName,
      lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      dateOfBirth: new Date(dateOfBirth),
      age
    });

    await newUser.save();

    res.status(201).json({ 
      msg: "User created successfully! You can now login with your credentials.",
      user: {
        id: newUser._id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
        age: newUser.age
      }
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ msg: "Server error during signup", error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    // Find user (case insensitive email search)
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ msg: "No account found with this email. Please sign up first." });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid password. Please try again." });
    }

    // Generate JWT
    const token = jwt.sign(
      { 
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      }, 
      process.env.JWT_SECRET || "fallback_secret", 
      { expiresIn: "24h" }
    );

    res.json({ 
      msg: "Login successful!",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        age: user.age
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ msg: "Server error during login", error: err.message });
  }
});

// Validate user email for forgot password
router.post("/validate-email", async (req, res) => {
  try {
    const { email, userType } = req.body;

    if (!email) {
      return res.status(400).json({ msg: "Email is required" });
    }

    if (userType === "admin") {
      // Admin email validation
      const adminEmail = "231fa04827@gmail.com";
      if (email.toLowerCase() !== adminEmail.toLowerCase()) {
        return res.status(400).json({ 
          msg: "Invalid admin email. Please enter the correct admin email address." 
        });
      }
      return res.json({ 
        msg: "Admin email validated successfully",
        isValid: true,
        userType: "admin"
      });
    } else {
      // User email validation
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        return res.status(400).json({ 
          msg: "No account found with this email address. Please check your email or sign up first." 
        });
      }
      return res.json({ 
        msg: "User email validated successfully",
        isValid: true,
        userType: "user",
        user: {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email
        }
      });
    }
  } catch (err) {
    console.error("Email validation error:", err);
    res.status(500).json({ msg: "Server error during email validation", error: err.message });
  }
});

// Reset password
router.post("/reset-password", async (req, res) => {
  try {
    const { email, newPassword, userType } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({ msg: "Email and new password are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ msg: "Password must be at least 6 characters long" });
    }

    if (userType === "admin") {
      // For admin, we don't store in database, just return success
      // The frontend will handle storing the admin password in localStorage
      return res.json({ 
        msg: "Admin password reset successful",
        userType: "admin"
      });
    } else {
      // For regular users, update password in database
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        return res.status(400).json({ msg: "User not found" });
      }

      // Hash new password
      const hashedPassword = await bcrypt.hash(newPassword, 12);
      
      // Update user password
      user.password = hashedPassword;
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      
      await user.save();

      res.json({ 
        msg: "Password reset successful! You can now login with your new password.",
        userType: "user"
      });
    }
  } catch (err) {
    console.error("Password reset error:", err);
    res.status(500).json({ msg: "Server error during password reset", error: err.message });
  }
});

export default router;
