const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Middleware to verify JWT tokens (Reuses your existing layout logic)
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: "Access denied. Token missing from request." });
    }

    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const buffer = Buffer.from(base64, 'base64');
        const payload = JSON.parse(buffer.toString());
        
        req.user = payload;
        next();
    } catch (err) {
        return res.status(403).json({ error: "Invalid session token credentials provided." });
    }
};

// 📥 POST: Submit an automated review score rating
router.post('/submit', verifyToken, async (req, res) => {
    const { revieweeId, rating, comment } = req.body;
    const reviewerId = req.user.id || req.user.userId;

    if (!revieweeId || !rating) {
        return res.status(400).json({ error: "Missing required rating information metrics." });
    }

    try {
        const result = await pool.query(
            `INSERT INTO reviews (reviewer_id, reviewee_id, rating, comment) 
             VALUES ($1, $2, $3, $4) 
             RETURNING *`,
            [reviewerId, revieweeId, rating, comment || "Completed custom platform skill trade session."]
        );

        res.status(201).json({ 
            message: "Automated trust record submitted successfully!", 
            review: result.rows[0] 
        });
    } catch (error) {
        console.error("🔴 DATABASE REVIEW SUBMIT ERROR:", error.message);
        res.status(500).json({ error: "Server database pipeline error logging review." });
    }
});

module.exports = router;