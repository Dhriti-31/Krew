const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const signup = async (req, res) => {
  try {
    const { name, email, password, collegeId, rollNumber } = req.body;

    if (!name || !email || !password || !collegeId || !rollNumber) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const existingUser = await pool.query(
      "SELECT id FROM users WHERE email = $1 OR college_id = $2",
      [email, collegeId]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email or college ID already registered.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users
       (name, email, password_hash, college_id, roll_number)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, college_id, roll_number, role`,
      [name, email, passwordHash, collegeId, rollNumber]
    );

    res.status(201).json({
      success: true,
      message: "Account created successfully!",
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Signup error:", error.message);

    res.status(500).json({
      success: false,
      message: "Something went wrong during signup.",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const user = result.rows[0];

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
    role: user.role,
  },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

    res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);

    res.status(500).json({
      success: false,
      message: "Something went wrong during login.",
    });
  }
};

const getMe = async (req, res) => {
  try {
    const result = await pool.query(
       `SELECT id, name, email, college_id, roll_number, role,
       bio, skills, interests, profile_picture_url, created_at
       FROM users
       WHERE id = $1`,
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Get profile error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch user profile.",
    });
  }
};

// Users can edit their own profile and cannot edit another user's profile through this API.
// Unchanged fields remain untouched, SQL parameters are used safely.

const updateProfile = async (req, res) => {
  try {
    const { name, bio, skills, interests, profilePictureUrl } = req.body;

    if (
      name === undefined &&
      bio === undefined &&
      skills === undefined &&
      interests === undefined &&
      profilePictureUrl === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one profile field is required.",
      });
    }

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      return res.status(400).json({
        success: false,
        message: "Name cannot be empty.",
      });
    }

    if (bio !== undefined && typeof bio !== "string") {
      return res.status(400).json({
        success: false,
        message: "Bio must be text.",
      });
    }

    if (skills !== undefined && !Array.isArray(skills)) {
      return res.status(400).json({
        success: false,
        message: "Skills must be an array.",
      });
    }

    if (interests !== undefined && !Array.isArray(interests)) {
      return res.status(400).json({
        success: false,
        message: "Interests must be an array.",
      });
    }

    if (
      profilePictureUrl !== undefined &&
      typeof profilePictureUrl !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Profile picture URL must be text.",
      });
    }

    const result = await pool.query(
      `UPDATE users
       SET name = COALESCE($1, name),
           bio = COALESCE($2, bio),
           skills = COALESCE($3, skills),
           interests = COALESCE($4, interests),
           profile_picture_url = COALESCE($5, profile_picture_url)
       WHERE id = $6
       RETURNING id, name, email, college_id, roll_number,
                 role, bio, skills, interests, profile_picture_url`,
      [
        name === undefined ? null : name.trim(),
        bio ?? null,
        skills ?? null,
        interests ?? null,
        profilePictureUrl ?? null,
        req.user.id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully! 💚",
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Update profile error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update profile.",
    });
  }
};

module.exports = { signup, login, getMe, updateProfile };