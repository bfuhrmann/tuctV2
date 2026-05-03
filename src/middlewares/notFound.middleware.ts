import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export function notFoundMiddleware(
    req: Request,
    _res: Response,
    next: NextFunction

){
    next(new AppError(
        `Cannot ${req.method} ${req.originalUrl}`, 
        404
    ));
}