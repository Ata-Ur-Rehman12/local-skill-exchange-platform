const express = require('express');
const router = express.Router();
const { sendConnectionRequest, getMyConnections, updateConnectionStatus } = require('../controllers/connectionController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/request', verifyToken, sendConnectionRequest);
router.get('/my-requests', verifyToken, getMyConnections);

// 🆕 Route to update status states securely
router.put('/status/:id', verifyToken, updateConnectionStatus);

module.exports = router;