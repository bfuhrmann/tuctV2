import type { Response } from 'express';

export const successResponse = <T,>(
  res: Response,
  data: T | T[],
  statusCode = 200
) => {
  const isArray = Array.isArray(data);

  return res.status(statusCode).json({
    success: true,
    status: statusCode,
    message: isArray
     ? data.length > 0
       ? "Dados encontrados"
        : "Nenhum registro encontrado"
      : "Operação realizada com sucesso",
    meta: {
      count: isArray? data.length : 1,
    },
    data,
  });
};