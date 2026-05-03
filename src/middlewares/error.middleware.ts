import { Request, Response, NextFunction } from "express";

type CustomError = {
  message?: string;
  status?: number;
  stack?: string;
};

export function errorMiddleware(
  err: CustomError,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const isDev = process.env.NODE_ENV === "development";
  const status = err.status ?? 500;

  if (isDev) {
    console.error("🔥 ERROR:", err);
  } else {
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
