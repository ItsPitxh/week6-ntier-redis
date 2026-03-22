#!/bin/bash
# สร้าง Self-Signed SSL Certificate สำหรับ Development
# ENGSE207 - Week 6 Load Balancing Version

SSL_DIR="./nginx/ssl"
mkdir -p $SSL_DIR

echo "🔐 กำลังสร้าง SSL Certificate..."

openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout $SSL_DIR/server.key \
    -out $SSL_DIR/server.crt \
    -subj "/C=TH/ST=ChiangMai/L=ChiangMai/O=RMUTL/OU=SoftwareEngineering/CN=localhost"

echo "✅ สร้าง SSL Certificate สำเร็จ!"
echo "   Certificate: $SSL_DIR/server.crt"
echo "   Private Key: $SSL_DIR/server.key"
