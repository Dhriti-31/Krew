
const pool = require("../config/db");

// CREATE PROJECT
const createProject = async (req, res) => {
  try {
    const { title, description, category, techStack } = req.body;

    if (!title?.trim() || !description?.trim() || !category?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title, description and category are required.",
      });
    }

    if (
      techStack !== undefined &&
      (!Array.isArray(techStack) ||
        !techStack.every((item) => typeof item === "string"))
    ) {
      return res.status(400).json({
        success: false,
        message: "Tech stack must be an array of strings.",
      });
    }

    const result = await pool.query(
      `INSERT INTO projects
       (title, description, category, tech_stack, created_by)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        title.trim(),
        description.trim(),
        category.trim(),
        techStack || [],
        req.user.id,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Project created successfully!",
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Create project error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create project.",
    });
  }
};

// GET ALL PROJECTS
const getAllProjects = async (req, res) => {
  try {
    const { search, category, status } = req.query;

    const result = await pool.query(
      `SELECT
         p.*,
         u.name AS creator_name,
         (SELECT COUNT(*)::int
          FROM teams t
          WHERE t.project_id = p.id) AS team_count
       FROM projects p
       JOIN users u ON u.id = p.created_by
       WHERE ($1::text IS NULL OR
              p.title ILIKE '%' || $1 || '%' OR
              p.description ILIKE '%' || $1 || '%')
         AND ($2::text IS NULL OR p.category = $2)
         AND ($3::text IS NULL OR p.status = $3)
       ORDER BY p.created_at DESC
       LIMIT 100`,
      [search || null, category || null, status || null]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      projects: result.rows,
    });
  } catch (error) {
    console.error("Get projects error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch projects.",
    });
  }
};

// GET SINGLE PROJECT
const getProjectById = async (req, res) => {
  try {
    const { projectId } = req.params;

    const result = await pool.query(
      `SELECT
         p.*,
         u.name AS creator_name,
         (SELECT COUNT(*)::int
          FROM teams t
          WHERE t.project_id = p.id) AS team_count
       FROM projects p
       JOIN users u ON u.id = p.created_by
       WHERE p.id = $1`,
      [projectId]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    res.status(200).json({
      success: true,
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Get project error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch project.",
    });
  }
};

// UPDATE OWN PROJECT
const updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, description, category, techStack, status } = req.body;

    if (
      title !== undefined &&
      (typeof title !== "string" || !title.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Title cannot be empty.",
      });
    }

    if (
      techStack !== undefined &&
      (!Array.isArray(techStack) ||
        !techStack.every((item) => typeof item === "string"))
    ) {
      return res.status(400).json({
        success: false,
        message: "Tech stack must be an array of strings.",
      });
    }

    const result = await pool.query(
      `UPDATE projects
       SET title = COALESCE($1, title),
           description = COALESCE($2, description),
           category = COALESCE($3, category),
           tech_stack = COALESCE($4, tech_stack),
           status = COALESCE($5, status)
       WHERE id = $6 AND created_by = $7
       RETURNING *`,
      [
        title === undefined ? null : title.trim(),
        description === undefined ? null : description,
        category === undefined ? null : category,
        techStack === undefined ? null : techStack,
        status === undefined ? null : status,
        projectId,
        req.user.id,
      ]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Project not found or you are not its creator.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully!",
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Update project error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update project.",
    });
  }
};

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
};
