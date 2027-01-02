
const pool = require("../config/db");

// Get all students
const getAllUsers = async (req, res) => {
  try {
    const { search, skill } = req.query;

    const result = await pool.query(
      `SELECT id, name, role, bio, skills, interests,
              profile_picture_url
       FROM users
       WHERE id != $1
         AND ($2::text IS NULL OR name ILIKE '%' || $2 || '%')
         AND ($3::text IS NULL OR $3 = ANY(skills))
       ORDER BY created_at DESC
       LIMIT 50`,
      [
        req.user.id,
        search || null,
        skill || null,
      ]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      users: result.rows,
    });
  } catch (error) {
    console.error("Get users error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch students.",
    });
  }
};

module.exports = { getAllUsers };


/* - Fetch registered users. Search by name.
Filter by skill.
Exclude the currently logged-in user
 Return a maximum of 50 results. */