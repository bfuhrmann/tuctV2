import { Request, Response, NextFunction } from "express";

export function customSecurityHeaders(
    _req: Request,
    res: Response,
    next: NextFunction

){
    //Remover identificação do Express
        res.removeHeader('X-Powered-By');

    // Segurança
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('X-Frame-Options', 'DENY');
        res.setHeader('X-XSS-Protection', '1; mode=block');

    //Header Custom
        res.setHeader('X-App-Name', 'TUCT-API');

    // Cache (evita dados sensíveis armazenados)
        res.setHeader('Cache-Control', 'no-store');

    next();
}