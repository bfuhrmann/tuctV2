"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundMiddleware = notFoundMiddleware;
const AppError_1 = require("../utils/AppError");
function notFoundMiddleware(req, _res, next) {
    next(new AppError_1.AppError(`Cannot ${req.method} ${req.originalUrl}`, 404));
}
