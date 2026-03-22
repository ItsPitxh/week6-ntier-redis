// ============================================================
// database.js — PostgreSQL Connection Config
// ENGSE207 - Week 6
// ============================================================

const { Pool } = require('pg');

const pool = new Pool({
    host:     process.env.DB_HOST     || 'db',
    port:     parseInt(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME     || 'taskboard_db',
    user:     process.env.DB_USER     || 'taskboard',
    password: process.env.DB_PASSWORD || 'taskboard123'
});

async function connectDB() {
    const client = await pool.connect();
    await client.query('SELECT 1');
    client.release();
}

module.exports = { pool, connectDB };
