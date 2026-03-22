#!/bin/bash
# เริ่มต้นระบบ Load Balancing
# ENGSE207 - Week 6

echo "🚀 เริ่มต้นระบบ Task Board (Load Balancing Version)..."

# ตรวจสอบ SSL Certificate
if [ ! -f "./nginx/ssl/server.crt" ]; then
    echo "⚠️  ไม่พบ SSL Certificate — กำลังสร้างใหม่..."
    bash scripts/generate-ssl.sh
fi

# เริ่ม Docker Compose
docker compose up -d

echo ""
echo "✅ ระบบเริ่มต้นสำเร็จ!"
echo "   🌐 เปิดเว็บ: https://localhost"
echo "   📊 ดู status: docker compose ps"
echo "   📋 ดู logs:   docker compose logs -f"
