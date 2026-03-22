// ============================================================
// taskRepository.js — Database Access Layer
// ENGSE207 - Week 6
// ============================================================

const { pool } = require('../config/database');

async function findAll() {
    const { rows } = await pool.query(
        'SELECT * FROM tasks ORDER BY created_at DESC'
    );
    return rows;
}

async function findById(id) {
    const { rows } = await pool.query(
        'SELECT * FROM tasks WHERE id = $1', [id]
    );
    return rows[0] || null;
}

async function create({ title, description, status = 'TODO', priority = 'MEDIUM' }) {
    const { rows } = await pool.query(
        `INSERT INTO tasks (title, description, status, priority)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [title, description, status, priority]
    );
    return rows[0];
}

async function update(id, { title, description, status, priority }) {
    const { rows } = await pool.query(
        `UPDATE tasks
         SET title = COALESCE($1, title),
             description = COALESCE($2, description),
             status = COALESCE($3, status),
             priority = COALESCE($4, priority)
         WHERE id = $5 RETURNING *`,
        [title, description, status, priority, id]
    );
    return rows[0] || null;
}

async function remove(id) {
    const { rows } = await pool.query(
        'DELETE FROM tasks WHERE id = $1 RETURNING *', [id]
    );
    return rows[0] || null;
}

module.exports = { findAll, findById, create, update, remove };
