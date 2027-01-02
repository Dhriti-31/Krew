const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createTeam,
  getAllTeams,
  getTeamById,
  requestToJoin,
  getTeamRequests,
  reviewJoinRequest,
} = require("../controllers/teamController");

// All team routes require authentication
router.use(verifyToken);

router.post("/", createTeam);
router.get("/", getAllTeams);

router.get("/:teamId/requests", getTeamRequests);
router.patch("/:teamId/requests/:requestId", reviewJoinRequest);

router.post("/:teamId/join", requestToJoin);
router.get("/:teamId", getTeamById);

module.exports = router;