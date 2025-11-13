// server.js - UPDATED WITH ALL ROUTES
require("dotenv").config();
const express = require("express");

const authRoutes = require("./routes/auth.routes");
const movieRoutes = require("./routes/movie.routes");
const theaterRoutes = require("./routes/theater.routes");
const showtimeRoutes = require("./routes/showtime.routes");
const bookingRoutes = require("./routes/booking.routes");
const errorMiddleware = require("./middleware/error.middleware");
const db = require("./models");

const app = express();
const PORT = process.env.PORT || 5000;

// CORS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HEALTH CHECK
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    message: "Movie Booking API is running",
  });
});

// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/theaters", theaterRoutes);
app.use("/api/showtimes", showtimeRoutes);
app.use("/api/bookings", bookingRoutes);

// ROOT ENDPOINT
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Movie Ticket Booking API",
    version: "1.0.0",
    endpoints: {
      health: "GET /health",
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
      },
      movies: {
        getAll: "GET /api/movies",
        getById: "GET /api/movies/:id",
        create: "POST /api/movies",
        update: "PUT /api/movies/:id",
        delete: "DELETE /api/movies/:id",
      },
      theaters: {
        getAll: "GET /api/theaters",
        getById: "GET /api/theaters/:id",
        create: "POST /api/theaters",
        update: "PUT /api/theaters/:id",
        delete: "DELETE /api/theaters/:id",
      },
      showtimes: {
        getAll: "GET /api/showtimes",
        getByMovie: "GET /api/showtimes/movie/:movieId",
        getById: "GET /api/showtimes/:id",
        create: "POST /api/showtimes",
        update: "PUT /api/showtimes/:id",
        delete: "DELETE /api/showtimes/:id",
      },
      bookings: {
        getUserBookings: "GET /api/bookings",
        getById: "GET /api/bookings/:id",
        create: "POST /api/bookings",
        cancel: "PUT /api/bookings/:id/cancel",
        getAllAdmin: "GET /api/bookings/admin/all",
      },
    },
  });
});

// 404 HANDLER
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ERROR HANDLING
app.use(errorMiddleware);

// START SERVER
db.sequelize
  .sync({ alter: false })
  .then(() => {
    console.log("✅ Database connected successfully");
    app.listen(PORT, () => {
      console.log("");
      console.log("═══════════════════════════════════════════");
      console.log("🎬 MOVIE BOOKING API SERVER STARTED");
      console.log("═══════════════════════════════════════════");
      console.log(`Port: ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
      console.log("");
      console.log("Available endpoints:");
      console.log("  ✅ GET http://localhost:${PORT}/");
      console.log("  ✅ GET http://localhost:${PORT}/health");
      console.log("  🔐 POST http://localhost:${PORT}/api/auth/register");
      console.log("  🔐 POST http://localhost:${PORT}/api/auth/login");
      console.log("  🎬 GET http://localhost:${PORT}/api/movies");
      console.log("  🏛️  GET http://localhost:${PORT}/api/theaters");
      console.log("  ⏰ GET http://localhost:${PORT}/api/showtimes");
      console.log("  🎫 GET http://localhost:${PORT}/api/bookings");
      console.log("═══════════════════════════════════════════");
      console.log("");
    });
  })
  .catch((err) => {
    console.error("❌ Database connection error:", err);
    process.exit(1);
  });

module.exports = app;
