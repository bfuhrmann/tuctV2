"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.successResponse = void 0;
const successResponse = (res, data, statusCode = 200) => {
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
            count: isArray ? data.length : 1,
        },
        data,
    });
};
exports.successResponse = successResponse;
