
const pool = require("../config/db");

// CREATE A PROBLEM
const createProblem = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      affectedPeople,
      techSolutionPotential,
    } = req.body;

    if (!title?.trim() || !description?.trim() || !category?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title, description and category are required.",
      });
    }

    const result = await pool.query(
      `INSERT INTO problems
       (title, description, category, affected_people,
        tech_solution_potential, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        title.trim(),
        description.trim(),
        category.trim(),
        affectedPeople || "",
        techSolutionPotential || "maybe",
        req.user.id,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Problem published successfully!",
      problem: result.rows[0],
    });
  } catch (error) {
    console.error("Create problem error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to publish problem.",
    });
  }
};

// GET ALL PROBLEMS
const getAllProblems = async (req, res) => {
  try {
    const { search, category, status } = req.query;

    const result = await pool.query(
      `SELECT
         p.*,
         u.name AS creator_name,
         COUNT(DISTINCT pe.user_id)::int AS validation_count,
         EXISTS (
           SELECT 1 FROM problem_experiences mine
           WHERE mine.problem_id = p.id
           AND mine.user_id = $4
         ) AS i_have_faced_this
       FROM problems p
       JOIN users u ON u.id = p.created_by
       LEFT JOIN problem_experiences pe ON pe.problem_id = p.id
       WHERE ($1::text IS NULL OR
              p.title ILIKE '%' || $1 || '%' OR
              p.description ILIKE '%' || $1 || '%')
         AND ($2::text IS NULL OR p.category = $2)
         AND ($3::text IS NULL OR p.status = $3)
       GROUP BY p.id, u.name
       ORDER BY p.created_at DESC
       LIMIT 100`,
      [search || null, category || null, status || null, req.user.id]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      problems: result.rows,
    });
  } catch (error) {
    console.error("Get problems error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch problems.",
    });
  }
};

// GET SINGLE PROBLEM
const getProblemById = async (req, res) => {
  try {
    const { problemId } = req.params;

    const result = await pool.query(
      `SELECT
         p.*,
         u.name AS creator_name,
         COUNT(DISTINCT pe.user_id)::int AS validation_count,
         EXISTS (
           SELECT 1 FROM problem_experiences mine
           WHERE mine.problem_id = p.id
           AND mine.user_id = $2
         ) AS i_have_faced_this
       FROM problems p
       JOIN users u ON u.id = p.created_by
       LEFT JOIN problem_experiences pe ON pe.problem_id = p.id
       WHERE p.id = $1
       GROUP BY p.id, u.name`,
      [problemId, req.user.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Problem not found.",
      });
    }

    res.status(200).json({
      success: true,
      problem: result.rows[0],
    });
  } catch (error) {
    console.error("Get problem error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch problem.",
    });
  }
};

// VALIDATE: I'VE FACED THIS TOO
const validateProblem = async (req, res) => {
  try {
    const { problemId } = req.params;

    const problem = await pool.query(
      "SELECT id FROM problems WHERE id = $1",
      [problemId]
    );

    if (!problem.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Problem not found.",
      });
    }

    const result = await pool.query(
      `INSERT INTO problem_experiences (problem_id, user_id)
       VALUES ($1, $2)
       ON CONFLICT (problem_id, user_id) DO NOTHING
       RETURNING *`,
      [problemId, req.user.id]
    );

    if (!result.rows.length) {
      return res.status(409).json({
        success: false,
        message: "You have already validated this problem.",
      });
    }

    res.status(201).json({
      success: true,
      message: "Your experience has been added!",
    });
  } catch (error) {
    console.error("Validate problem error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to validate problem.",
    });
  }
};

// REMOVE VALIDATION
const removeValidation = async (req, res) => {
  try {
    const { problemId } = req.params;

    const result = await pool.query(
      `DELETE FROM problem_experiences
       WHERE problem_id = $1 AND user_id = $2
       RETURNING id`,
      [problemId, req.user.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Your validation was not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Your validation has been removed.",
    });
  } catch (error) {
    console.error("Remove validation error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to remove validation.",
    });
  }
};

// ADD A SOLUTION SUGGESTION
const addSuggestion = async (req, res) => {
  try {
    const { problemId } = req.params;
    const { suggestion } = req.body;

    if (!suggestion?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Suggestion cannot be empty.",
      });
    }

    const problem = await pool.query(
      "SELECT id FROM problems WHERE id = $1",
      [problemId]
    );

    if (!problem.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Problem not found.",
      });
    }

    const result = await pool.query(
      `INSERT INTO problem_suggestions
       (problem_id, user_id, suggestion)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [problemId, req.user.id, suggestion.trim()]
    );

    res.status(201).json({
      success: true,
      message: "Solution suggestion added!",
      suggestion: result.rows[0],
    });
  } catch (error) {
    console.error("Add suggestion error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to add suggestion.",
    });
  }
};

// GET SOLUTION SUGGESTIONS
const getSuggestions = async (req, res) => {
  try {
    const { problemId } = req.params;

    const result = await pool.query(
      `SELECT
         ps.id,
         ps.suggestion,
         ps.created_at,
         u.id AS user_id,
         u.name AS user_name
       FROM problem_suggestions ps
       JOIN users u ON u.id = ps.user_id
       WHERE ps.problem_id = $1
       ORDER BY ps.created_at DESC`,
      [problemId]
    );

    res.status(200).json({
      success: true,
      suggestions: result.rows,
    });
  } catch (error) {
    console.error("Get suggestions error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch suggestions.",
    });
  }
};

// UPDATE PROBLEM STATUS
const updateProblemStatus = async (req, res) => {
  try {
    const { problemId } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "open",
      "in_discussion",
      "solving",
      "solved",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid problem status.",
      });
    }

    const result = await pool.query(
      `UPDATE problems
       SET status = $1
       WHERE id = $2 AND created_by = $3
       RETURNING *`,
      [status, problemId, req.user.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Problem not found or you are not its creator.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Problem status updated!",
      problem: result.rows[0],
    });
  } catch (error) {
    console.error("Update status error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to update problem status.",
    });
  }
};

module.exports = {
  createProblem,
  getAllProblems,
  getProblemById,
  validateProblem,
  removeValidation,
  addSuggestion,
  getSuggestions,
  updateProblemStatus,
};
