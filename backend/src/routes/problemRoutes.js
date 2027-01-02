
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createProblem,
  getAllProblems,
  getProblemById,
  validateProblem,
  removeValidation,
  addSuggestion,
  getSuggestions,
  updateProblemStatus,
} = require("../controllers/problemController");

router.use(verifyToken);

router.post("/", createProblem);
router.get("/", getAllProblems);

router.get("/:problemId", getProblemById);

router.post("/:problemId/validate", validateProblem);
router.delete("/:problemId/validate", removeValidation);

router.post("/:problemId/suggestions", addSuggestion);
router.get("/:problemId/suggestions", getSuggestions);

router.patch("/:problemId/status", updateProblemStatus);

module.exports = router;
