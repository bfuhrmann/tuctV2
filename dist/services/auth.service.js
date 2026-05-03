"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.logout = exports.refresh = exports.login = exports.register = void 0;
const prisma_1 = require("../config/prisma");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const AppError_1 = require("../utils/AppError");
const auth_1 = require("../utils/auth");
const register = async (data) => {
    const userExists = await prisma_1.prisma.user.findUnique({
        where: { email: data.email },
    });
    if (userExists) {
        throw new AppError_1.AppError("Email já cadastrado", 409);
    }
    const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
    const user = await prisma_1.prisma.user.create({
        data: {
            ...data,
            password: hashedPassword,
        },
    });
    return user;
};
exports.register = register;
const login = async (email, password) => {
    const user = await prisma_1.prisma.user.findUnique({
        where: { email },
    });
    if (!user)
        throw new AppError_1.AppError("Credenciais inválidas", 401);
    const isMatch = await bcryptjs_1.default.compare(password, user.password);
    if (!isMatch)
        throw new AppError_1.AppError("Credenciais inválidas", 401);
    const payload = {
        id: user.id,
        role: user.role,
    };
    const accessToken = (0, auth_1.generateAccessToken)(payload);
    const refreshToken = (0, auth_1.generateRefreshToken)(payload);
    await prisma_1.prisma.refreshToken.create({
        data: {
            token: refreshToken,
            userId: user.id,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
    });
    return { user, accessToken, refreshToken };
};
exports.login = login;
const refresh = async (token) => {
    const stored = await prisma_1.prisma.refreshToken.findUnique({
        where: { token },
    });
    if (!stored)
        throw new AppError_1.AppError("Refresh token inválido", 403);
    const payload = (0, auth_1.verifyRefreshToken)(token);
    const newAccessToken = (0, auth_1.generateAccessToken)({
        id: payload.id,
        role: payload.role,
    });
    return { accessToken: newAccessToken };
};
exports.refresh = refresh;
const logout = async (token) => {
    await prisma_1.prisma.refreshToken.deleteMany({
        where: { token },
    });
    return { message: "Logout realizado com sucesso" };
};
exports.logout = logout;
const deleteUser = async (userId) => {
    // Remove tokens primeiro
    await prisma_1.prisma.refreshToken.deleteMany({
        where: { userId },
    });
    // Remove usuário
    await prisma_1.prisma.user.delete({
        where: { id: userId },
    });
    return { message: "Usuário deletado com sucesso" };
};
exports.deleteUser = deleteUser;
