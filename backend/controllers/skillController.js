const pool = require('../config/db');

// Add a skill listing
const addSkill = async (req, res) => {
    const { title, description, type } = req.body;
    const userId = req.user.id || req.user.userId; 

    if (!userId) {
        return res.status(400).json({ error: "User identity could not be verified from token." });
    }

    try {
        const newSkill = await pool.query(
            "INSERT INTO skills (user_id, title, description, type) VALUES ($1, $2, $3, $4) RETURNING *",
            [userId, title, description, type]
        );

        res.status(201).json({
            message: "Skill listed successfully! 🤝",
            skill: newSkill.rows[0]
        });
    } catch (error) {
        console.error("🔴 DATABASE REJECTION ERROR:", error.message);
        res.status(500).json({ error: "Server error while saving skill." });
    }
};

// Fetch all skills
const getSkills = async (req, res) => {
    try {
        const allSkills = await pool.query(
            `SELECT skills.*, users.name as user_name 
             FROM skills 
             JOIN users ON skills.user_id = users.id 
             ORDER BY skills.created_at DESC`
        );

        res.status(200).json(allSkills.rows);
    } catch (error) {
        console.error("🔴 FETCH SKILLS ERROR:", error.message);
        res.status(500).json({ error: "Server error while retrieving skills." });
    }
};

// Delete skill logic
const deleteSkill = async (req, res) => {
    const { id } = req.params; 
    const userId = req.user.id || req.user.userId;

    try {
        const checkOwner = await pool.query("SELECT * FROM skills WHERE id = $1", [id]);
        
        if (checkOwner.rows.length === 0) {
            return res.status(404).json({ error: "Skill entry not found." });
        }

        if (Number(checkOwner.rows[0].user_id) !== Number(userId)) {
            return res.status(403).json({ error: "Unauthorized! You can only pull down posts you authored." });
        }

        await pool.query("DELETE FROM skills WHERE id = $1", [id]);
        res.status(200).json({ message: "Skill listing deleted cleanly from the grid." });
        
    } catch (error) {
        console.error("🔴 DELETE ROUTE ERROR:", error.message);
        res.status(500).json({ error: "Server error while trying to remove skill." });
    }
};

// 🆕 UPDATE existing skill listing row logic securely (PUT)
const updateSkill = async (req, res) => {
    const { id } = req.params;
    const { title, description, type } = req.body;
    const userId = req.user.id || req.user.userId;

    try {
        // 🔒 Verify ownership check sequence
        const checkOwner = await pool.query("SELECT * FROM skills WHERE id = $1", [id]);

        if (checkOwner.rows.length === 0) {
            return res.status(404).json({ error: "Skill posting matching parameters not found." });
        }

        if (Number(checkOwner.rows[0].user_id) !== Number(userId)) {
            return res.status(403).json({ error: "Access Denied! You are not authorized to edit this listing." });
        }

        // Run PostgreSQL Update injection string parameters
        const updatedRecord = await pool.query(
            "UPDATE skills SET title = $1, description = $2, type = $3 WHERE id = $4 RETURNING *",
            [title, description, type, id]
        );

        res.status(200).json({
            message: "Listing updated perfectly! 🚀",
            skill: updatedRecord.rows[0]
        });

    } catch (error) {
        console.error("🔴 UPDATE ROUTE ERROR:", error.message);
        res.status(500).json({ error: "Server error occurred during execution rewrite updates." });
    }
};

module.exports = { addSkill, getSkills, deleteSkill, updateSkill };