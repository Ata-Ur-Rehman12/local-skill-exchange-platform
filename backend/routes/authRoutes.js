const express = require('express');
const router = express.Router();
const { login, register } = require('../controllers/authController');

// Authentication API Route Definitions
router.post('/login', login);
router.post('/register', register); // 🆕 Exposed endpoint: POST /api/auth/register

module.exports = router;