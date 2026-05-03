"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const auth_1 = require("../utils/auth");
const AppError_1 = require("../utils/AppError");
const authMiddleware = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        throw new AppError_1.AppError("Token não fornecido", 401);
    }
    if (!authHeader.startsWith("Bearer ")) {
        throw new AppError_1.AppError("Formato do token inválido", 401);
    }
    const token = authHeader.split(" ")[1];
    try {
        const decoded = (0, auth_1.verifyAccessToken)(token);
        req.user = decoded;
        next();
    }
    catch {
        throw new AppError_1.AppError("Token inválido", 401);
    }
};
exports.authMiddleware = authMiddleware;
