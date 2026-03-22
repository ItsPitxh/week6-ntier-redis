// ============================================================
// redis.js — Redis Connection Config
// ENGSE207 - Week 6
// ============================================================

const { createClient } = require('redis');

let client;

async function connectRedis() {
    client = createClient({
        socket: {
            host: process.env.REDIS_HOST || 'redis',
            port: parseInt(process.env.REDIS_PORT) || 6379
        }
    });

    client.on('error', (err) => console.error('Redis error:', err));
    await client.connect();
    return client;
}

function getRedis() {
    if (!client) throw new Error('Redis ยังไม่ได้เชื่อมต่อ');
    return client;
}

module.exports = { connectRedis, getRedis };
