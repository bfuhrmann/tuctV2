"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
exports.swaggerSpec = (0, swagger_jsdoc_1.default)({
    definition: {
        openapi: "3.0.0",
        info: {
            title: "TUCT API",
            version: "1.0.0",
            description: "API com Node.js + Prisma + JWT",
        },
        servers: [
            {
                url: "https://apiv1.tuct.com.br/",
            },
        ],
        components: {
            schemas: {
                // 🔐 AUTH
                RegisterInput: {
                    type: "object",
                    required: ["name", "email", "password"],
                    properties: {
                        name: {
                            type: "string",
                            example: "João Silva",
                        },
                        email: {
                            type: "string",
                            example: "joao@email.com",
                        },
                        password: {
                            type: "string",
                            example: "123456",
                        },
                        role: {
                            type: "string",
                            enum: ["USER", "ADMIN"],
                            example: "USER",
                        },
                    },
                },
                // 🔥 GIRA INPUT
                GiraInput: {
                    type: "object",
                    required: ["title", "description", "dateGira"],
                    properties: {
                        title: {
                            type: "string",
                            example: "Gira de Exu",
                        },
                        description: {
                            type: "string",
                            example: "Trabalho espiritual",
                        },
                        imageGira: {
                            type: "string",
                            example: "https://imagem.com/exu.jpg",
                        },
                        dateGira: {
                            type: "string",
                            format: "date-time",
                            example: "2026-04-20T20:00:00.000Z",
                        },
                        isPublic: {
                            type: "boolean",
                            example: true,
                        },
                        confirmGira: {
                            type: "boolean",
                            example: false,
                        },
                    },
                },
                // 📦 RESPONSE PADRÃO
                ApiResponse: {
                    type: "object",
                    properties: {
                        success: {
                            type: "boolean",
                            example: true,
                        },
                        status: {
                            type: "integer",
                            example: 200,
                        },
                        message: {
                            type: "string",
                            example: "Dados encontrados",
                        },
                        meta: {
                            type: "object",
                            properties: {
                                count: {
                                    type: "integer",
                                    example: 1,
                                },
                            },
                        },
                        data: {
                            type: "object",
                        },
                    },
                },
            },
            // 🔐 JWT
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ["./src/routes/*.ts"],
});
