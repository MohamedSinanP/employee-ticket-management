require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const ticketRoutes = require("./routes/ticket");
const connectDB = require("./config/db");

const app = express();

// =====================
// Database Connection
// =====================
connectDB();

// =====================
// Middlewares
// =====================
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// =====================
// Routes
// =====================
app.use("/api/auth", authRoutes);

app.use("/api/ticket", ticketRoutes);

// =====================
// Health Check
// =====================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Ticket Management API Running"
  });
});

// =====================
// 404 Handler
// =====================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

// =====================
// Global Error Handler
// =====================
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// =====================
// Start Server
// =====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});