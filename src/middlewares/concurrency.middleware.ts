import { Request, Response, NextFunction } from "express";

let activeRequests = 0;
const MAX_REQUESTS = 10;

export const concurrencyMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (activeRequests >= MAX_REQUESTS) {
    return res.status(503).json({
      message: 'Servidor ocupado, tente novamente',
    });
  }

  activeRequests++;

  let finished = false;

  const cleanup = () => {
    if (!finished) {
      activeRequests--;
      finished = true;
    }
  };

  res.on('finish', cleanup);
  res.on('close', cleanup);
  res.on('error', cleanup);

  next();
};