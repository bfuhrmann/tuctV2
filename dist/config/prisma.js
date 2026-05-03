"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
const client_1 = require("@prisma/client");
exports.prisma = new client_1.PrismaClient();
console.log('MODELS:', Object.keys(exports.prisma).filter(k => !k.startsWith('_') && !k.startsWith('$')));
