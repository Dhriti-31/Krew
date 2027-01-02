const pool = require("../config/db");

// Check whether user is a member of a community
const checkMembership = async (communityId, userId) => {
  const result = await pool.query(
    `SELECT role FROM community_members
     WHERE community_id = $1 AND user_id = $2`,
    [communityId, userId]
  );

  return result.rows[0] || null;
};

// CREATE COMMUNITY
const createCommunity = async (req, res) => {
  const { name, description, category } = req.body;

  if (!name || !category) {
    return res.status(400).json({
      success: false,
      message: "Community name and category are required.",
    });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const communityResult = await client.query(
      `INSERT INTO communities (name, description, category, created_by)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name.trim(), description || "", category.trim(), req.user.id]
    );

    const community = communityResult.rows[0];

    // Creator automatically becomes admin
    await client.query(
      `INSERT INTO community_members (community_id, user_id, role)
       VALUES ($1, $2, 'admin')`,
      [community.id, req.user.id]
    );

    // Create default Announcements group
    await client.query(
      `INSERT INTO community_groups
       (community_id, name, description, group_type, created_by)
       VALUES ($1, 'Announcements', 'Official community announcements', 'announcement', $2)`,
      [community.id, req.user.id]
    );

    await client.query("COMMIT");

    res.status(201).json({
      success: true,
      message: "Community created successfully!",
      community,
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Create community error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create community.",
    });
  } finally {
    client.release();
  }
};

// GET ALL COMMUNITIES
const getAllCommunities = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         c.*,
         u.name AS creator_name,
         COUNT(DISTINCT cm.user_id)::int AS member_count,
         EXISTS (
           SELECT 1
           FROM community_members mine
           WHERE mine.community_id = c.id
           AND mine.user_id = $1
         ) AS is_member
       FROM communities c
       JOIN users u ON u.id = c.created_by
       LEFT JOIN community_members cm ON cm.community_id = c.id
       GROUP BY c.id, u.name
       ORDER BY c.created_at DESC`,
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      communities: result.rows,
    });
  } catch (error) {
    console.error("Get communities error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch communities.",
    });
  }
};

// GET COMMUNITY DETAILS
const getCommunityById = async (req, res) => {
  try {
    const { communityId } = req.params;

    const result = await pool.query(
      `SELECT
         c.*,
         u.name AS creator_name,
         COUNT(DISTINCT cm.user_id)::int AS member_count,
         EXISTS (
           SELECT 1
           FROM community_members mine
           WHERE mine.community_id = c.id
           AND mine.user_id = $2
         ) AS is_member
       FROM communities c
       JOIN users u ON u.id = c.created_by
       LEFT JOIN community_members cm ON cm.community_id = c.id
       WHERE c.id = $1
       GROUP BY c.id, u.name`,
      [communityId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Community not found.",
      });
    }

    res.status(200).json({
      success: true,
      community: result.rows[0],
    });
  } catch (error) {
    console.error("Get community error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch community.",
    });
  }
};

// JOIN COMMUNITY
const joinCommunity = async (req, res) => {
  try {
    const { communityId } = req.params;

    const community = await pool.query(
      "SELECT id FROM communities WHERE id = $1",
      [communityId]
    );

    if (community.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Community not found.",
      });
    }

    const result = await pool.query(
      `INSERT INTO community_members (community_id, user_id, role)
       VALUES ($1, $2, 'member')
       ON CONFLICT (community_id, user_id) DO NOTHING
       RETURNING *`,
      [communityId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(409).json({
        success: false,
        message: "You are already a member.",
      });
    }

    res.status(201).json({
      success: true,
      message: "You joined the community!",
    });
  } catch (error) {
    console.error("Join community error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to join community.",
    });
  }
};

// GET COMMUNITY MEMBERS
const getCommunityMembers = async (req, res) => {
  try {
    const { communityId } = req.params;

    const membership = await checkMembership(communityId, req.user.id);

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "Join the community to view its members.",
      });
    }

    const result = await pool.query(
      `SELECT u.id, u.name, u.bio, u.skills, u.profile_picture_url,
              cm.role, cm.joined_at
       FROM community_members cm
       JOIN users u ON u.id = cm.user_id
       WHERE cm.community_id = $1
       ORDER BY cm.joined_at ASC`,
      [communityId]
    );

    res.status(200).json({
      success: true,
      members: result.rows,
    });
  } catch (error) {
    console.error("Get community members error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch members.",
    });
  }
};

// CREATE COMMUNITY GROUP
const createGroup = async (req, res) => {
  try {
    const { communityId } = req.params;
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Group name is required.",
      });
    }

    const membership = await checkMembership(communityId, req.user.id);

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "Join the community first.",
      });
    }

    if (!["admin", "moderator"].includes(membership.role)) {
      return res.status(403).json({
        success: false,
        message: "Only admins and moderators can create groups.",
      });
    }

    const result = await pool.query(
      `INSERT INTO community_groups
       (community_id, name, description, group_type, created_by)
       VALUES ($1, $2, $3, 'discussion', $4)
       RETURNING *`,
      [communityId, name.trim(), description || "", req.user.id]
    );

    res.status(201).json({
      success: true,
      message: "Group created successfully!",
      group: result.rows[0],
    });
  } catch (error) {
    console.error("Create group error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create group.",
    });
  }
};

// GET COMMUNITY GROUPS
const getCommunityGroups = async (req, res) => {
  try {
    const { communityId } = req.params;

    const membership = await checkMembership(communityId, req.user.id);

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "Join the community to view its groups.",
      });
    }

    const result = await pool.query(
      `SELECT *
       FROM community_groups
       WHERE community_id = $1
       ORDER BY created_at ASC`,
      [communityId]
    );

    res.status(200).json({
      success: true,
      groups: result.rows,
    });
  } catch (error) {
    console.error("Get groups error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch groups.",
    });
  }
};

// GET GROUP MESSAGES
const getGroupMessages = async (req, res) => {
  try {
    const { communityId, groupId } = req.params;

    const membership = await checkMembership(communityId, req.user.id);

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "Join the community first.",
      });
    }

    const group = await pool.query(
      `SELECT id FROM community_groups
       WHERE id = $1 AND community_id = $2`,
      [groupId, communityId]
    );

    if (group.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Group not found.",
      });
    }

    const result = await pool.query(
      `SELECT m.id, m.content, m.created_at,
              u.id AS sender_id, u.name AS sender_name,
              u.profile_picture_url
       FROM messages m
       JOIN users u ON u.id = m.sender_id
       WHERE m.group_id = $1
       ORDER BY m.created_at ASC
       LIMIT 100`,
      [groupId]
    );

    res.status(200).json({
      success: true,
      messages: result.rows,
    });
  } catch (error) {
    console.error("Get messages error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch messages.",
    });
  }
};

// SEND GROUP MESSAGE
const sendGroupMessage = async (req, res) => {
  try {
    const { communityId, groupId } = req.params;
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty.",
      });
    }

    const membership = await checkMembership(communityId, req.user.id);

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "Join the community to send messages.",
      });
    }

    const group = await pool.query(
      `SELECT id, group_type FROM community_groups
       WHERE id = $1 AND community_id = $2`,
      [groupId, communityId]
    );

    if (group.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Group not found.",
      });
    }

    if (
      group.rows[0].group_type === "announcement" &&
      !["admin", "moderator"].includes(membership.role)
    ) {
      return res.status(403).json({
        success: false,
        message: "Only admins and moderators can post announcements.",
      });
    }

    const result = await pool.query(
      `INSERT INTO messages (sender_id, group_id, content)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [req.user.id, groupId, content.trim()]
    );

    res.status(201).json({
      success: true,
      message: "Message sent!",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Send message error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to send message.",
    });
  }
};

module.exports = {
  createCommunity,
  getAllCommunities,
  getCommunityById,
  joinCommunity,
  getCommunityMembers,
  createGroup,
  getCommunityGroups,
  getGroupMessages,
  sendGroupMessage,
};