const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const { getAllUsers } = require("../controllers/usersController");

router.get("/", verifyToken, getAllUsers);

module.exports = router;

// creates our protected endpoints : GET /api/users