// ============================================================
// taskRoutes.js — API Route Definitions
// ENGSE207 - Week 6
// ============================================================

const express = require('express');
const router = express.Router();
const controller = require('../controllers/taskController');

// GET    /api/tasks          — ดึง tasks ทั้งหมด (มี Cache)
// POST   /api/tasks          — สร้าง task ใหม่ (Invalidate Cache)
// GET    /api/tasks/:id      — ดึง task ตาม ID (มี Cache)
// PUT    /api/tasks/:id      — แก้ไข task (Invalidate Cache)
// DELETE /api/tasks/:id      — ลบ task (Invalidate Cache)

router.get('/tasks',       controller.getAll);
router.post('/tasks',      controller.create);
router.get('/tasks/:id',   controller.getById);
router.put('/tasks/:id',   controller.update);
router.delete('/tasks/:id', controller.remove);

module.exports = router;
