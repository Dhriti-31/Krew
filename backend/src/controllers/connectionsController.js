
const pool = require("../config/db");

// Send a connection request
const sendRequest = async (req, res) => {
  try {
    const senderId = req.user.id;
    const { receiverId } = req.body;

    if (!Number.isInteger(Number(receiverId)) || Number(receiverId) <= 0) {
      return res.status(400).json({
        success: false,
        message: "A valid receiver ID is required.",
      });
    }

    const targetId = Number(receiverId);

    if (senderId === targetId) {
      return res.status(400).json({
        success: false,
        message: "You cannot connect with yourself.",
      });
    }

    const existing = await pool.query(
      `SELECT id, sender_id, receiver_id, status
       FROM connections
       WHERE (sender_id = $1 AND receiver_id = $2)
          OR (sender_id = $2 AND receiver_id = $1)
       LIMIT 1`,
      [senderId, targetId]
    );

    if (existing.rows.length > 0) {
      const connection = existing.rows[0];

      if (connection.status === "accepted") {
        return res.status(409).json({
          success: false,
          message: "You are already connected.",
        });
      }

      if (connection.status === "pending") {
        return res.status(409).json({
          success: false,
          message: "A connection request already exists.",
        });
      }

      const updated = await pool.query(
        `UPDATE connections
         SET sender_id = $1, receiver_id = $2, status = 'pending'
         WHERE id = $3
         RETURNING *`,
        [senderId, targetId, connection.id]
      );

      return res.status(200).json({
        success: true,
        message: "Connection request sent again.",
        connection: updated.rows[0],
      });
    }

    const result = await pool.query(
      `INSERT INTO connections (sender_id, receiver_id, status)
       VALUES ($1, $2, 'pending')
       RETURNING *`,
      [senderId, targetId]
    );

    res.status(201).json({
      success: true,
      message: "Connection request sent!",
      connection: result.rows[0],
    });
  } catch (error) {
    console.error("Send request error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to send connection request.",
    });
  }
};

// Get all accepted connections
const getConnections = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.id AS connection_id,
              u.id, u.name, u.role, u.bio, u.skills,
              u.interests, u.profile_picture_url
       FROM connections c
       JOIN users u
         ON u.id = CASE
           WHEN c.sender_id = $1 THEN c.receiver_id
           ELSE c.sender_id
         END
       WHERE (c.sender_id = $1 OR c.receiver_id = $1)
         AND c.status = 'accepted'
       ORDER BY c.id DESC`,
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      connections: result.rows,
    });
  } catch (error) {
    console.error("Get connections error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch connections.",
    });
  }
};

// Get incoming pending requests
const getIncomingRequests = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.id AS connection_id,
              u.id, u.name, u.role, u.bio, u.skills,
              u.interests, u.profile_picture_url
       FROM connections c
       JOIN users u ON u.id = c.sender_id
       WHERE c.receiver_id = $1 AND c.status = 'pending'
       ORDER BY c.id DESC`,
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      requests: result.rows,
    });
  } catch (error) {
    console.error("Incoming requests error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch incoming requests.",
    });
  }
};

// Get outgoing pending requests
const getOutgoingRequests = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.id AS connection_id,
              u.id, u.name, u.role, u.bio, u.skills,
              u.interests, u.profile_picture_url
       FROM connections c
       JOIN users u ON u.id = c.receiver_id
       WHERE c.sender_id = $1 AND c.status = 'pending'
       ORDER BY c.id DESC`,
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      requests: result.rows,
    });
  } catch (error) {
    console.error("Outgoing requests error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch outgoing requests.",
    });
  }
};

// Accept an incoming request
const acceptRequest = async (req, res) => {
  try {
    const result = await pool.query(
      `UPDATE connections
       SET status = 'accepted'
       WHERE id = $1
         AND receiver_id = $2
         AND status = 'pending'
       RETURNING *`,
      [req.params.connectionId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Pending request not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Connection request accepted!",
      connection: result.rows[0],
    });
  } catch (error) {
    console.error("Accept request error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to accept request.",
    });
  }
};

// Reject an incoming request
const rejectRequest = async (req, res) => {
  try {
    const result = await pool.query(
      `UPDATE connections
       SET status = 'rejected'
       WHERE id = $1
         AND receiver_id = $2
         AND status = 'pending'
       RETURNING *`,
      [req.params.connectionId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Pending request not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Connection request rejected.",
    });
  } catch (error) {
    console.error("Reject request error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to reject request.",
    });
  }
};

// Cancel an outgoing request
const cancelRequest = async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM connections
       WHERE id = $1
         AND sender_id = $2
         AND status = 'pending'
       RETURNING id`,
      [req.params.connectionId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Outgoing request not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Connection request cancelled.",
    });
  } catch (error) {
    console.error("Cancel request error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to cancel request.",
    });
  }
};

// Remove an accepted connection
const removeConnection = async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM connections
       WHERE id = $1
         AND (sender_id = $2 OR receiver_id = $2)
         AND status = 'accepted'
       RETURNING id`,
      [req.params.connectionId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Connection not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Connection removed.",
    });
  } catch (error) {
    console.error("Remove connection error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to remove connection.",
    });
  }
};

module.exports = {
  sendRequest,
  getConnections,
  getIncomingRequests,
  getOutgoingRequests,
  acceptRequest,
  rejectRequest,
  cancelRequest,
  removeConnection,
};
