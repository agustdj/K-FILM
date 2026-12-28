
import "dotenv/config";

import express from "express";
import cors from "cors";
import compression from "compression";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import filmRoutes from "./routes/filmRoute.js";

const app = express();

// Security
app.use(helmet());

// CORS - GET API only
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

// Compression
app.use(compression());

// Body parser
app.use(express.json({ limit: "1mb" }));

// Rate limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", apiLimiter);

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "K-FILM API is running",
  });
});

// Film routes
app.use("/api/films", filmRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message: "Internal server error",
  });
});

// Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`K-FILM API running on port ${PORT}`);
    });

    // Graceful shutdown
    const shutdown = () => {
      console.log("Closing server...");

      server.close(async () => {
        const mongoose = await import("mongoose");
        await mongoose.default.connection.close();

        console.log("Server closed");
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);

  } catch (error) {
    console.error("Server startup error:", error);
    process.exit(1);
  }
};

startServer();
