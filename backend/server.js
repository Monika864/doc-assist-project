import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import emailRoutes from "./routes/emailRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes 
app.use("/api/auth", authRoutes);
app.use("/api", emailRoutes);

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log(" MongoDB connected");
    app.listen(process.env.PORT, () =>
      console.log(' Server running on http://localhost:${process.env.PORT}')
    );
  })
  .catch((err) => console.error(" DB Connection Failed:", err));