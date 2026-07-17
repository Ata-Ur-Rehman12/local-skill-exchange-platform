const pool = require('../config/db');

// Send a connection request
const sendConnectionRequest = async (req, res) => {
    const { receiverId, skillId } = req.body;
    const senderId = req.user.id || req.user.userId;

    if (Number(senderId) === Number(receiverId)) {
        return res.status(400).json({ error: "You cannot send a connection request to yourself!" });
    }

    try {
        const existing = await pool.query(
            "SELECT * FROM connections WHERE sender_id = $1 AND receiver_id = $2 AND skill_id = $3",
            [senderId, receiverId, skillId]
        );

        if (existing.rows.length > 0) {
            return res.status(400).json({ error: "You have already sent a request for this skill listing." });
        }

        await pool.query(
            "INSERT INTO connections (sender_id, receiver_id, skill_id) VALUES ($1, $2, $3)",
            [senderId, receiverId, skillId]
        );

        res.status(201).json({ message: "Connection request sent successfully! 🚀" });
    } catch (error) {
        console.error("🔴 SEND CONNECTION ERROR:", error.message);
        res.status(500).json({ error: "Server error while sending connection request." });
    }
};

// 🔄 UPDATED: Get connection requests received + calculate sender's teaching stats
const getMyConnections = async (req, res) => {
    const userId = req.user.id || req.user.userId;

    try {
        // Advanced SQL: Computes average rating AND counts total completed reviews (lessons taught)
        const requests = await pool.query(
            `SELECT c.id, c.status, c.skill_id, u.id AS sender_id, u.name AS sender_name, u.email AS sender_email, s.title AS skill_title,
             COALESCE(ROUND(AVG(r.rating), 1), 0.0) AS sender_rating,
             COUNT(DISTINCT r.id) AS taught_count
             FROM connections c
             JOIN users u ON c.sender_id = u.id
             JOIN skills s ON c.skill_id = s.id
             LEFT JOIN reviews r ON r.reviewee_id = u.id
             WHERE c.receiver_id = $1
             GROUP BY c.id, u.id, s.title
             ORDER BY c.created_at DESC`,
            [userId]
        );

        res.status(200).json(requests.rows);
    } catch (error) {
        console.error("🔴 GET CONNECTIONS ERROR:", error.message);
        res.status(500).json({ error: "Server error while fetching connections." });
    }
};

// Gatekeeper Action: Update request status (Accept or Reject)
const updateConnectionStatus = async (req, res) => {
    const { id } = req.params; // connection ID
    const { status } = req.body; // 'accepted' or 'rejected'
    const userId = req.user.id || req.user.userId;

    if (!['accepted', 'rejected'].includes(status)) {
        return res.status(400).json({ error: "Invalid status state value received." });
    }

    try {
        // Validate that the request belongs to the logged-in user before updating
        const verifyOwnership = await pool.query(
            "SELECT * FROM connections WHERE id = $1 AND receiver_id = $2",
            [id, userId]
        );

        if (verifyOwnership.rows.length === 0) {
            return res.status(403).json({ error: "Unauthorized access alteration attempt blocked." });
        }

        if (status === 'rejected') {
            // Drop from table entirely if rejected to clear database clutter
            await pool.query("DELETE FROM connections WHERE id = $1", [id]);
            return res.status(200).json({ message: "Request declined and dismissed securely. ❌" });
        } else {
            // Update to accepted status state
            await pool.query(
                "UPDATE connections SET status = 'accepted' WHERE id = $1",
                [id]
            );
            return res.status(200).json({ message: "Request accepted successfully! Contact unlocked. ✅" });
        }
    } catch (error) {
        console.error("🔴 UPDATE STATUS ERROR:", error.message);
        res.status(500).json({ error: "Server pipeline error while processing state update." });
    }
};

module.exports = { sendConnectionRequest, getMyConnections, updateConnectionStatus };