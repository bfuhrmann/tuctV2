import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";
import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";

export const hasPermission = (permissionName: string) => {
  return async (req: AuthRequest, _res: Response, next: NextFunction) => {
    try {
      const user = req.user;

      const permission = await prisma.rolePermission.findFirst({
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
        throw new AppError("Sem permissão", 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};