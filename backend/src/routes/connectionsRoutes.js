
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  sendRequest,
  getConnections,
  getIncomingRequests,
  getOutgoingRequests,
  acceptRequest,
  rejectRequest,
  cancelRequest,
  removeConnection,
} = require("../controllers/connectionsController");

// All connection routes require authentication
router.use(verifyToken);

// Send a request
router.post("/request", sendRequest);

// Get connections and requests
router.get("/", getConnections);
router.get("/incoming", getIncomingRequests);
router.get("/outgoing", getOutgoingRequests);

// Accept or reject incoming requests
router.patch("/:connectionId/accept", acceptRequest);
router.patch("/:connectionId/reject", rejectRequest);

// Cancel outgoing request or remove connection
router.delete("/:connectionId/cancel", cancelRequest);
router.delete("/:connectionId", removeConnection);

module.exports = router;
