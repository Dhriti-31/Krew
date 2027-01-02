
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
} = require("../controllers/projectsController");

router.use(verifyToken);

router.post("/", createProject);
router.get("/", getAllProjects);
router.get("/:projectId", getProjectById);
router.put("/:projectId", updateProject);

module.exports = router;
