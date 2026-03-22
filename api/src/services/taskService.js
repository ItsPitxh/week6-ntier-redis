// ============================================================
// taskService.js — Business Logic + Cache-Aside Pattern
// ENGSE207 - Week 6
// ============================================================

const taskRepository = require('../repositories/taskRepository');
const { getRedis } = require('../config/redis');

const CACHE_TTL = parseInt(process.env.CACHE_TTL) || 60; // วินาที
const CACHE_KEY_ALL = 'tasks:all';
const cacheKey = (id) => `tasks:${id}`;

// ============================================================
// Cache-Aside Pattern: อ่านข้อมูล
// 1. ตรวจ Redis ก่อน
// 2. ถ้า HIT → ส่งคืนจาก Cache
// 3. ถ้า MISS → Query DB แล้วเก็บใน Cache
// ============================================================

async function getAllTasks() {
    const redis = getRedis();
    const cached = await redis.get(CACHE_KEY_ALL);

    if (cached) {
        console.log(`CACHE HIT ✅ ${CACHE_KEY_ALL}`);
        return JSON.parse(cached);
    }

    console.log(`CACHE MISS ❌ ${CACHE_KEY_ALL} — Query DB`);
    const tasks = await taskRepository.findAll();
    await redis.setEx(CACHE_KEY_ALL, CACHE_TTL, JSON.stringify(tasks));
    return tasks;
}

async function getTaskById(id) {
    const redis = getRedis();
    const key = cacheKey(id);
    const cached = await redis.get(key);

    if (cached) {
        console.log(`CACHE HIT ✅ ${key}`);
        return JSON.parse(cached);
    }

    console.log(`CACHE MISS ❌ ${key} — Query DB`);
    const task = await taskRepository.findById(id);
    if (task) await redis.setEx(key, CACHE_TTL, JSON.stringify(task));
    return task;
}

// ============================================================
// Cache Invalidation: เมื่อข้อมูลเปลี่ยน ลบ Cache ทิ้ง
// ============================================================

async function createTask(data) {
    const task = await taskRepository.create(data);
    const redis = getRedis();
    await redis.del(CACHE_KEY_ALL); // Invalidate list cache
    console.log(`CACHE INVALIDATED 🗑️ ${CACHE_KEY_ALL}`);
    return task;
}

async function updateTask(id, data) {
    const task = await taskRepository.update(id, data);
    if (!task) return null;
    const redis = getRedis();
    await Promise.all([
        redis.del(CACHE_KEY_ALL),
        redis.del(cacheKey(id))
    ]);
    console.log(`CACHE INVALIDATED 🗑️ ${CACHE_KEY_ALL}, ${cacheKey(id)}`);
    return task;
}

async function deleteTask(id) {
    const task = await taskRepository.remove(id);
    if (!task) return null;
    const redis = getRedis();
    await Promise.all([
        redis.del(CACHE_KEY_ALL),
        redis.del(cacheKey(id))
    ]);
    console.log(`CACHE INVALIDATED 🗑️ ${CACHE_KEY_ALL}, ${cacheKey(id)}`);
    return task;
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
