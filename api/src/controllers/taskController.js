// ============================================================
// taskController.js — HTTP Request Handler
// ENGSE207 - Week 6
// ============================================================

const taskService = require('../services/taskService');

async function getAll(req, res, next) {
    try {
        const tasks = await taskService.getAllTasks();
        res.json({ success: true, data: tasks, count: tasks.length });
    } catch (err) { next(err); }
}

async function getById(req, res, next) {
    try {
        const task = await taskService.getTaskById(req.params.id);
        if (!task) return res.status(404).json({ success: false, message: 'ไม่พบ task' });
        res.json({ success: true, data: task });
    } catch (err) { next(err); }
}

async function create(req, res, next) {
    try {
        const task = await taskService.createTask(req.body);
        res.status(201).json({ success: true, data: task });
    } catch (err) { next(err); }
}

async function update(req, res, next) {
    try {
        const task = await taskService.updateTask(req.params.id, req.body);
        if (!task) return res.status(404).json({ success: false, message: 'ไม่พบ task' });
        res.json({ success: true, data: task });
    } catch (err) { next(err); }
}

async function remove(req, res, next) {
    try {
        const task = await taskService.deleteTask(req.params.id);
        if (!task) return res.status(404).json({ success: false, message: 'ไม่พบ task' });
        res.json({ success: true, data: task });
    } catch (err) { next(err); }
}

module.exports = { getAll, getById, create, update, remove };
