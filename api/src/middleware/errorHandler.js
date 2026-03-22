// ============================================================
// errorHandler.js — Global Error Middleware
// ENGSE207 - Week 6
// ============================================================

function errorHandler(err, req, res, next) {
    console.error('❌ Error:', err.message);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'เกิดข้อผิดพลาดภายใน Server'
    });
}

module.exports = errorHandler;
