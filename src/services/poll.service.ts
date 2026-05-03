import { prisma } from "../config/prisma";

export const create = async (question: string, options: string[], createdBy: number, description?: string, endsAt?: Date) => {
  return prisma.poll.create({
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

export const list = async () => {
  return prisma.poll.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      options: true,
      _count: { select: { votes: true } },
      creator: { select: { id: true, name: true } }
    }
  });
};

export const getById = async (id: number) => {
  return prisma.poll.findUnique({
    where: { id },
    include: {
      options: true,
      creator: { select: { id: true, name: true } }
    }
  });
};

export const vote = async (pollId: number, optionId: number, userId: number) => {
  return prisma.$transaction(async (tx) => {
    const poll = await tx.poll.findUnique({ where: { id: pollId } });
    if (!poll) throw new Error("Enquete não encontrada");
    if (poll.endsAt && poll.endsAt < new Date()) throw new Error("Enquete encerrada");

    const option = await tx.option.findFirst({ where: { id: optionId, pollId } });
    if (!option) throw new Error("Opção inválida");

    return tx.vote.create({
      data: { pollId, optionId, userId }
    });
  });
};

export const results = async (id: number) => {
  const poll = await prisma.poll.findUnique({
    where: { id },
    include: {
      options: { include: { _count: { select: { votes: true } } } },
      _count: { select: { votes: true } }
    }
  });
  if (!poll) return null;

  const total = poll._count.votes;
  return {
    id: poll.id,
    question: poll.question,
    total,
    options: poll.options.map(o => ({
      id: o.id,
      text: o.text,
      votes: o._count.votes,
      percent: total? Math.round((o._count.votes / total) * 100) : 0
    }))
  };
};

export const remove = async (id: number, userId: number) => {
  const poll = await prisma.poll.findUnique({ where: { id } });
  if (!poll || poll.createdBy!== userId) throw new Error("Sem permissão");
  return prisma.poll.delete({ where: { id } });
};