
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dns from "dns";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SlotSpot API is running",
  });
});

// Start Express before connecting to MongoDB
app.listen(PORT, () => {
  console.log(`SlotSpot server running on port ${PORT}`);
});

// Connect to MongoDB separately
connectDB().catch((error) => {
  console.log("MongoDB is unavailable. We will troubleshoot it separately.");
});
