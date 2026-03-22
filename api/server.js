// ============================================================
// server.js — Entry Point
// Task Board API พร้อม Redis Cache + Load Balancing
// ENGSE207 - Week 6
// ============================================================

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./src/routes/taskRoutes');
const errorHandler = require('./src/middleware/errorHandler');
const { connectDB } = require('./src/config/database');
const { connectRedis } = require('./src/config/redis');

const app = express();
const PORT = process.env.PORT || 3000;
const INSTANCE_ID = process.env.INSTANCE_ID || 'api_unknown';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', taskRoutes);

// Health Check — แสดง instance ID เพื่อทดสอบ Load Balancing
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        instance: INSTANCE_ID,
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Error Handler
app.use(errorHandler);

// เริ่มต้น Server
async function start() {
    try {
        await connectDB();
        console.log('✅ เชื่อมต่อ PostgreSQL สำเร็จ');

        await connectRedis();
        console.log('✅ เชื่อมต่อ Redis สำเร็จ');

        app.listen(PORT, () => {
            console.log(`🚀 ${INSTANCE_ID} รันที่ port ${PORT}`);
        });
    } catch (err) {
        console.error('❌ เริ่มต้น server ล้มเหลว:', err);
        process.exit(1);
    }
}

start();
