const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Test the connection immediately on boot
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('❌ Database connection failure:', err.stack);
    } else {
        console.log('✅ PostgreSQL Database connected successfully!');
    }
});

module.exports = pool;