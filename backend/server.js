const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import database configuration
const pool = require('./config/db');

// Import application routing layers
const authRoutes = require('./routes/authRoutes');
const skillRoutes = require('./routes/skillRoutes'); 
const connectionRoutes = require('./routes/connectionRoutes');
const reviewRoutes = require('./routes/reviewRoutes'); // 🆕 Imported review tracking routes

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware configuration
app.use(cors());
app.use(express.json()); 

// Mount the endpoints pipelines
app.use('/api/auth', authRoutes);
app.use('/api/skills', skillRoutes); 
app.use('/api/connections', connectionRoutes);
app.use('/api/reviews', reviewRoutes); // 🆕 Mounted automated rating reviews endpoint group

// Health check route
app.get('/api/health', (req, res) => {
    res.json({ status: "healthy", message: "Welcome to your Local Skill Exchange API!" });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is officially running smoothly on port ${PORT}`);
});