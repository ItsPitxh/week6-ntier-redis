-- ============================================================
-- Database Initialization Script
-- ENGSE207 - Week 6 Load Balancing Version
-- ============================================================

-- สร้างตาราง tasks
CREATE TABLE IF NOT EXISTS tasks (
    id          SERIAL PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    description TEXT,
    status      VARCHAR(20)  NOT NULL DEFAULT 'TODO'
                    CHECK (status IN ('TODO', 'IN_PROGRESS', 'DONE')),
    priority    VARCHAR(10)  NOT NULL DEFAULT 'MEDIUM'
                    CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH')),
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ฟังก์ชันอัปเดต updated_at อัตโนมัติ
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger สำหรับอัปเดต updated_at
CREATE TRIGGER update_tasks_updated_at
    BEFORE UPDATE ON tasks
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Index สำหรับ query ที่ใช้บ่อย
CREATE INDEX IF NOT EXISTS idx_tasks_status   ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);

-- ข้อมูลตัวอย่าง (Seed Data)
INSERT INTO tasks (title, description, status, priority) VALUES
    ('ติดตั้ง Docker', 'ติดตั้ง Docker Desktop และตั้งค่า docker-compose', 'DONE', 'HIGH'),
    ('ตั้งค่า Nginx Load Balancer', 'กำหนด upstream และ Round-Robin ใน nginx.conf', 'DONE', 'HIGH'),
    ('เพิ่ม Redis Cache', 'เชื่อมต่อ Redis และ implement Cache-Aside Pattern', 'IN_PROGRESS', 'HIGH'),
    ('ทดสอบ Load Balancing', 'ส่ง request และตรวจสอบว่ากระจายไปทุก instance', 'TODO', 'MEDIUM'),
    ('เขียน Analysis Report', 'วิเคราะห์ผลกระทบ Cache และ LB ต่อ Quality Attributes', 'TODO', 'MEDIUM'),
    ('ทำ Load Test', 'ใช้ ab หรือ k6 ทดสอบ throughput ก่อน/หลัง LB', 'TODO', 'LOW');

-- แสดงผลลัพธ์
SELECT 'ข้อมูล seed สำเร็จ — ' || COUNT(*) || ' tasks' AS result FROM tasks;
