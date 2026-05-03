"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasPermission = void 0;
const prisma_1 = require("../config/prisma");
const AppError_1 = require("../utils/AppError");
const hasPermission = (permissionName) => {
    return async (req, _res, next) => {
        try {
            const user = req.user;
            const permission = await prisma_1.prisma.rolePermission.findFirst({
                where: {
                    role: user.role,
                    permission: {
                        name: permissionName,
                    },
                },
                include: {
                    permission: true,
                },
            });
            if (!permission) {
                throw new AppError_1.AppError("Sem permissão", 403);
            }
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.hasPermission = hasPermission;
