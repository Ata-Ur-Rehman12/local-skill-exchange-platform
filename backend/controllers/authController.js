const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// 1. 🆕 USER REGISTRATION (SIGN UP)
const register = async (req, res) => {
    const { name, email, password } = req.body;

    // Simple validation check
    if (!name || !email || !password) {
        return res.status(400).json({ error: "Please fulfill all inputs: Name, Email, and Password." });
    }

    try {
        // Check if the user email already exists in PostgreSQL
        const userExists = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ error: "An account with this email already exists." });
        }

        // 🔒 Cryptographic Protection: Hash the password before saving!
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Insert the secure profile row into your database table
        const newUser = await pool.query(
            "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email",
            [name, email, hashedPassword]
        );

        res.status(201).json({
            message: "Account created beautifully! 🎉",
            user: newUser.rows[0]
        });

    } catch (error) {
        console.error("🔴 REGISTRATION CONTROLLER ERROR:", error.message);
        res.status(500).json({ error: "Server error occurred during account registration." });
    }
};

// 2. EXISTING USER LOGIN
const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const userResult = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        
        if (userResult.rows.length === 0) {
            return res.status(401).json({ error: "Invalid email credentials." });
        }

        const user = userResult.rows[0];

        // Compare incoming plain password against the cryptographic database hash
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid password authentication credentials." });
        }

        // Sign and issue a dynamic JWT token payload
        const token = jwt.sign(
            { id: user.id, name: user.name, email: user.email },
            process.env.JWT_SECRET || 'fallback_development_key',
            { expiresIn: '24h' }
        );

        res.status(200).json({
            message: "Login successful!",
            token,
            user: { id: user.id, name: user.name, email: user.email }
        });

    } catch (error) {
        console.error("🔴 LOGIN CONTROLLER ERROR:", error.message);
        res.status(500).json({ error: "Server error occurred during login verification." });
    }
};

module.exports = { register, login };