
const pool = require("../config/db");

// Create a team
const createTeam = async (req, res) => {
  const client = await pool.connect();

  try {
    const { name, description, projectId, maxMembers } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Team name is required.",
      });
    }

    const memberLimit = maxMembers === undefined ? 6 : Number(maxMembers);

    if (!Number.isInteger(memberLimit) || memberLimit < 2 || memberLimit > 50) {
      return res.status(400).json({
        success: false,
        message: "Maximum members must be between 2 and 50.",
      });
    }

    await client.query("BEGIN");

    const teamResult = await client.query(
      `INSERT INTO teams
       (name, description, project_id, team_lead_id, max_members)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        name.trim(),
        description || "",
        projectId || null,
        req.user.id,
        memberLimit,
      ]
    );

    const team = teamResult.rows[0];

    // Automatically add the creator as team lead
    await client.query(
      `INSERT INTO team_members (team_id, user_id, role)
       VALUES ($1, $2, 'team_lead')`,
      [team.id, req.user.id]
    );

    await client.query("COMMIT");

    res.status(201).json({
      success: true,
      message: "Team created successfully!",
      team,
    });
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Create team error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create team.",
    });
  } finally {
    client.release();
  }
};

// Get all teams
const getAllTeams = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         t.*,
         u.name AS team_lead_name,
         COUNT(tm.id)::INTEGER AS member_count,
         EXISTS (
           SELECT 1 FROM team_members mine
           WHERE mine.team_id = t.id AND mine.user_id = $1
         ) AS is_member,
         (
           SELECT r.status
           FROM team_join_requests r
           WHERE r.team_id = t.id AND r.user_id = $1
         ) AS my_request_status
       FROM teams t
       JOIN users u ON u.id = t.team_lead_id
       LEFT JOIN team_members tm ON tm.team_id = t.id
       GROUP BY t.id, u.name
       ORDER BY t.created_at DESC`,
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      teams: result.rows,
    });
  } catch (error) {
    console.error("Get teams error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch teams.",
    });
  }
};

// Get one team's details and members
const getTeamById = async (req, res) => {
  try {
    const teamResult = await pool.query(
      `SELECT t.*, u.name AS team_lead_name
       FROM teams t
       JOIN users u ON u.id = t.team_lead_id
       WHERE t.id = $1`,
      [req.params.teamId]
    );

    if (teamResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Team not found.",
      });
    }

    const membersResult = await pool.query(
      `SELECT
         tm.role AS team_role,
         tm.joined_at,
         u.id,
         u.name,
         u.bio,
         u.skills,
         u.interests,
         u.profile_picture_url
       FROM team_members tm
       JOIN users u ON u.id = tm.user_id
       WHERE tm.team_id = $1
       ORDER BY tm.joined_at ASC`,
      [req.params.teamId]
    );

    res.status(200).json({
      success: true,
      team: teamResult.rows[0],
      members: membersResult.rows,
    });
  } catch (error) {
    console.error("Get team error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch team details.",
    });
  }
};

// Request to join a team
const requestToJoin = async (req, res) => {
  const client = await pool.connect();

  try {
    const teamId = Number(req.params.teamId);
    const userId = req.user.id;

    if (!Number.isInteger(teamId) || teamId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid team ID.",
      });
    }

    await client.query("BEGIN");

    const teamResult = await client.query(
      "SELECT * FROM teams WHERE id = $1 FOR UPDATE",
      [teamId]
    );

    if (teamResult.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(404).json({
        success: false,
        message: "Team not found.",
      });
    }

    const team = teamResult.rows[0];

    const memberResult = await client.query(
      `SELECT id FROM team_members
       WHERE team_id = $1 AND user_id = $2`,
      [teamId, userId]
    );

    if (memberResult.rows.length > 0) {
      await client.query("ROLLBACK");

      return res.status(409).json({
        success: false,
        message: "You are already a member of this team.",
      });
    }

    const countResult = await client.query(
      "SELECT COUNT(*)::INTEGER AS count FROM team_members WHERE team_id = $1",
      [teamId]
    );

    if (countResult.rows[0].count >= team.max_members) {
      await client.query("ROLLBACK");

      return res.status(409).json({
        success: false,
        message: "This team has reached its member limit.",
      });
    }

    const requestResult = await client.query(
      `INSERT INTO team_join_requests (team_id, user_id, status)
       VALUES ($1, $2, 'pending')
       ON CONFLICT (team_id, user_id)
       DO UPDATE SET status = 'pending', created_at = CURRENT_TIMESTAMP
       WHERE team_join_requests.status = 'rejected'
       RETURNING *`,
      [teamId, userId]
    );

    if (requestResult.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(409).json({
        success: false,
        message: "A join request already exists.",
      });
    }

    await client.query("COMMIT");

    res.status(201).json({
      success: true,
      message: "Join request sent successfully!",
      request: requestResult.rows[0],
    });
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Join request error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to send join request.",
    });
  } finally {
    client.release();
  }
};

// Get pending requests for a team
const getTeamRequests = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         r.id AS request_id,
         r.status,
         r.created_at,
         u.id AS user_id,
         u.name,
         u.bio,
         u.skills,
         u.interests,
         u.profile_picture_url
       FROM team_join_requests r
       JOIN teams t ON t.id = r.team_id
       JOIN users u ON u.id = r.user_id
       WHERE r.team_id = $1
         AND t.team_lead_id = $2
         AND r.status = 'pending'
       ORDER BY r.created_at ASC`,
      [req.params.teamId, req.user.id]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      requests: result.rows,
    });
  } catch (error) {
    console.error("Get team requests error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch join requests.",
    });
  }
};

// Approve or reject a join request
const reviewJoinRequest = async (req, res) => {
  const client = await pool.connect();

  try {
    const teamId = Number(req.params.teamId);
    const requestId = Number(req.params.requestId);
    const { decision } = req.body;

    if (
      !Number.isInteger(teamId) ||
      teamId <= 0 ||
      !Number.isInteger(requestId) ||
      requestId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid team or request ID.",
      });
    }

    if (!["approved", "rejected"].includes(decision)) {
      return res.status(400).json({
        success: false,
        message: "Decision must be approved or rejected.",
      });
    }

    await client.query("BEGIN");

    const teamResult = await client.query(
      "SELECT * FROM teams WHERE id = $1 AND team_lead_id = $2 FOR UPDATE",
      [teamId, req.user.id]
    );

    if (teamResult.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(403).json({
        success: false,
        message: "Only the team lead can review requests.",
      });
    }

    const requestResult = await client.query(
      `SELECT * FROM team_join_requests
       WHERE id = $1 AND team_id = $2 AND status = 'pending'
       FOR UPDATE`,
      [requestId, teamId]
    );

    if (requestResult.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(404).json({
        success: false,
        message: "Pending join request not found.",
      });
    }

    const request = requestResult.rows[0];
    const team = teamResult.rows[0];

    if (decision === "approved") {
      const countResult = await client.query(
        "SELECT COUNT(*)::INTEGER AS count FROM team_members WHERE team_id = $1",
        [teamId]
      );

      if (countResult.rows[0].count >= team.max_members) {
        await client.query("ROLLBACK");

        return res.status(409).json({
          success: false,
          message: "Team is full. Cannot approve this request.",
        });
      }

      await client.query(
        `INSERT INTO team_members (team_id, user_id, role)
         VALUES ($1, $2, 'member')`,
        [teamId, request.user_id]
      );
    }

    await client.query(
      `UPDATE team_join_requests
       SET status = $1
       WHERE id = $2`,
      [decision, requestId]
    );

    await client.query("COMMIT");

    res.status(200).json({
      success: true,
      message: decision === "approved"
        ? "Student added to the team!"
        : "Join request rejected.",
    });
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Review request error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to review join request.",
    });
  } finally {
    client.release();
  }
};

module.exports = {
  createTeam,
  getAllTeams,
  getTeamById,
  requestToJoin,
  getTeamRequests,
  reviewJoinRequest,
};
