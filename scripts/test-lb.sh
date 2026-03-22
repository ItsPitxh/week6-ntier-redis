#!/bin/bash
# ทดสอบ Load Balancing — ส่ง request หลายครั้งเพื่อดูว่า LB กระจาย request หรือเปล่า
# ENGSE207 - Week 6

echo "🔄 ทดสอบ Load Balancing (ส่ง 9 requests)..."
echo "────────────────────────────────────────────"

for i in {1..9}; do
    RESPONSE=$(curl -sk https://localhost/api/health)
    INSTANCE=$(echo $RESPONSE | grep -o '"instance":"[^"]*"' | cut -d'"' -f4)
    echo "  Request $i → Instance: ${INSTANCE:-unknown}"
done

echo "────────────────────────────────────────────"
echo "✅ ถ้า LB ทำงาน ควรเห็น api_1, api_2, api_3 สลับกัน (Round-Robin)"
