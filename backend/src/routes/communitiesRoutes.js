const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createCommunity,
  getAllCommunities,
  getCommunityById,
  joinCommunity,
  getCommunityMembers,
  createGroup,
  getCommunityGroups,
  getGroupMessages,
  sendGroupMessage,
} = require("../controllers/communitiesController");

router.use(verifyToken);

// Community routes
router.post("/", createCommunity);
router.get("/", getAllCommunities);
router.get("/:communityId", getCommunityById);
router.post("/:communityId/join", joinCommunity);
router.get("/:communityId/members", getCommunityMembers);

// Group routes
router.post("/:communityId/groups", createGroup);
router.get("/:communityId/groups", getCommunityGroups);

// Group chat routes
router.get(
  "/:communityId/groups/:groupId/messages",
  getGroupMessages
);

router.post(
  "/:communityId/groups/:groupId/messages",
  sendGroupMessage
);

module.exports = router;