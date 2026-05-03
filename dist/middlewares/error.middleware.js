"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = errorMiddleware;
function errorMiddleware(err, _req, res, _next) {
    const isDev = process.env.NODE_ENV === "development";
    const status = err.status ?? 500;
    if (isDev) {
        console.error("🔥 ERROR:", err);
    }
    else {
        console.error("🔥 ERROR:", err.message);
    }
    res.status(status).json({
        success: false,
        error: {
            message: isDev
                ? err.message
                : status === 500
                    ? "Internal Server Error"
                    : err.message,
            status,
            ...(isDev && { stack: err.stack }),
        },
    });
}
