const express = require('express');
const router = express.Router();
const { addSkill, getSkills, deleteSkill, updateSkill } = require('../controllers/skillController');
const verifyToken = require('../middleware/authMiddleware');

// POST route to add a skill (Protected)
router.post('/add', verifyToken, addSkill);

// GET route to fetch all skills (Protected)
router.get('/', verifyToken, getSkills);

// DELETE endpoint route path parameters (Protected)
router.delete('/:id', verifyToken, deleteSkill);

// 🆕 PUT endpoint route path parameters (Protected)
router.put('/:id', verifyToken, updateSkill);

module.exports = router;