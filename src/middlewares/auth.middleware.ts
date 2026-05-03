import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/auth";
import { AppError } from "../utils/AppError";

export interface AuthRequest extends Request {
  user?: any;
}

export const authMiddleware = (
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError("Token não fornecido", 401);
  }

  if (!authHeader.startsWith("Bearer ")) {
    throw new AppError("Formato do token inválido", 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch {
    throw new AppError("Token inválido", 401);
  }
};