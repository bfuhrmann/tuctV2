"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.results = exports.vote = exports.getById = exports.list = exports.create = void 0;
const prisma_1 = require("../config/prisma");
const create = async (question, options, createdBy, description, endsAt) => {
    return prisma_1.prisma.poll.create({
        data: {
            question,
            description,
            endsAt,
            createdBy,
            options: { create: options.map(text => ({ text })) }
        },
        include: { options: true, creator: { select: { id: true, name: true } } }
    });
};
exports.create = create;
const list = async () => {
    return prisma_1.prisma.poll.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            options: true,
            _count: { select: { votes: true } },
            creator: { select: { id: true, name: true } }
        }
    });
};
exports.list = list;
const getById = async (id) => {
    return prisma_1.prisma.poll.findUnique({
        where: { id },
        include: {
            options: true,
            creator: { select: { id: true, name: true } }
        }
    });
};
exports.getById = getById;
const vote = async (pollId, optionId, userId) => {
    return prisma_1.prisma.$transaction(async (tx) => {
        const poll = await tx.poll.findUnique({ where: { id: pollId } });
        if (!poll)
            throw new Error("Enquete não encontrada");
        if (poll.endsAt && poll.endsAt < new Date())
            throw new Error("Enquete encerrada");
        const option = await tx.option.findFirst({ where: { id: optionId, pollId } });
        if (!option)
            throw new Error("Opção inválida");
        return tx.vote.create({
            data: { pollId, optionId, userId }
        });
    });
};
exports.vote = vote;
const results = async (id) => {
    const poll = await prisma_1.prisma.poll.findUnique({
        where: { id },
        include: {
            options: { include: { _count: { select: { votes: true } } } },
            _count: { select: { votes: true } }
        }
    });
    if (!poll)
        return null;
    const total = poll._count.votes;
    return {
        id: poll.id,
        question: poll.question,
        total,
        options: poll.options.map(o => ({
            id: o.id,
            text: o.text,
            votes: o._count.votes,
            percent: total ? Math.round((o._count.votes / total) * 100) : 0
        }))
    };
};
exports.results = results;
const remove = async (id, userId) => {
    const poll = await prisma_1.prisma.poll.findUnique({ where: { id } });
    if (!poll || poll.createdBy !== userId)
        throw new Error("Sem permissão");
    return prisma_1.prisma.poll.delete({ where: { id } });
};
exports.remove = remove;
