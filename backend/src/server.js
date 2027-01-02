
const express = require("express");
const cors = require("cors");
const authorizeRoles = require("./middleware/roleMiddleware");
const usersRoutes = require("./routes/usersRoutes");
const connectionsRoutes = require("./routes/connectionsRoutes");
const teamsRoutes = require("./routes/teamsRoutes");
const communitiesRoutes = require("./routes/communitiesRoutes");
const problemRoutes = require("./routes/problemRoutes");
const projectsRoutes = require("./routes/projectsRoutes");

const verifyToken = require("./middleware/authMiddleware");
const authRoutes = require("./routes/authRoutes");
const pool = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Krew Backend! 🚀");
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/connections", connectionsRoutes);
app.use("/api/teams", teamsRoutes);
app.use("/api/communities", communitiesRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/projects", projectsRoutes);

// Database connection test
app.get("/api/db-check", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      message: "Krew database connected successfully! 💚",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed.",
    });
  }
});

// Protected test route
app.get("/api/protected", verifyToken, (req, res) => {
  res.json({
    success: true,
    message: "Welcome! You are authenticated. 💚",
    user: req.user,
  });
});

app.get(
  "/api/team-lead-check",
  verifyToken,
  authorizeRoles("team_lead"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome, Team Lead! 💚",
    });
  }
);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Krew server running on port ${PORT}`);
});
