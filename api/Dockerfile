# ============================================================
# Dockerfile — Node.js API (Load Balancing Version)
# ENGSE207 - Week 6
# ============================================================

FROM node:20-alpine

# ติดตั้ง dependencies สำหรับ health check
RUN apk add --no-cache curl

WORKDIR /app

# คัดลอก package files ก่อน (ใช้ประโยชน์จาก Docker layer cache)
COPY package*.json ./
RUN npm ci --only=production

# คัดลอก source code
COPY . .

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
    CMD node -e "fetch('http://localhost:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
