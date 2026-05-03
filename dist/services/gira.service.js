"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGira = exports.getById = exports.update = exports.createMany = exports.create = exports.getByDay = exports.getByMonth = exports.getAll = void 0;
const prisma_1 = require("../config/prisma");
const getAll = async () => {
    return prisma_1.prisma.gira.findMany({
        orderBy: { dateGira: "asc" },
    });
};
exports.getAll = getAll;
const getByMonth = async (year, month) => {
    return prisma_1.prisma.gira.findMany({
        where: {
            dateGira: {
                gte: new Date(year, month - 1, 1),
                lte: new Date(year, month, 0, 23, 59, 59),
            },
        },
        orderBy: { dateGira: "asc" },
    });
};
exports.getByMonth = getByMonth;
const getByDay = async (date) => {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);
    return prisma_1.prisma.gira.findMany({
        where: {
            dateGira: {
                gte: start,
                lte: end,
            },
        },
    });
};
exports.getByDay = getByDay;
const create = async (data) => {
    return prisma_1.prisma.gira.create({
        data,
    });
};
exports.create = create;
const createMany = async (data) => {
    return prisma_1.prisma.gira.createMany({
        data,
        skipDuplicates: true,
    });
};
exports.createMany = createMany;
const update = async (id, data) => {
    const exists = await prisma_1.prisma.gira.findUnique({
        where: { id },
    });
    if (!exists) {
        throw new Error("Gira não encontrada");
    }
    return prisma_1.prisma.gira.update({
        where: { id },
        data,
    });
};
exports.update = update;
const getById = async (id) => {
    return prisma_1.prisma.gira.findUnique({
        where: { id },
    });
};
exports.getById = getById;
const deleteGira = async (id) => {
    const exists = await prisma_1.prisma.gira.findUnique({
        where: { id },
    });
    if (!exists) {
        throw new Error("Gira não encontrada");
    }
    await prisma_1.prisma.gira.delete({
        where: { id },
    });
    // return { message: "Gira deletada com sucesso" };
};
exports.deleteGira = deleteGira;
