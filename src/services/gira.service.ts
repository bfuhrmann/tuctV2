import { prisma } from "../config/prisma";

export const getAll = async () => {
  return prisma.gira.findMany({
    orderBy: { dateGira: "asc" },
  });
};

export const getByMonth = async (year: number, month: number) => {
  return prisma.gira.findMany({
    where: {
      dateGira: {
        gte: new Date(year, month - 1, 1),
        lte: new Date(year, month, 0, 23, 59, 59),
      },
    },
    orderBy: { dateGira: "asc" },
  });
};

export const getByDay = async (date: string) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  return prisma.gira.findMany({
    where: {
      dateGira: {
        gte: start,
        lte: end,
      },
    },
  });
};

export const create = async(data: any)=>{
  return prisma.gira.create({
    data,
  });
};

export const createMany = async (data: any[])=>{
  return prisma.gira.createMany({
    data,
    skipDuplicates: true,
  });
};

export const update = async(id: number, data:any)=>{
  const exists = await prisma.gira.findUnique({
    where: { id },
  });
  if(!exists){
    throw new Error("Gira não encontrada");
  }
  return prisma.gira.update({
    where: { id },
    data,
  });
};

export const getById = async (id: number )=>{
  return prisma.gira.findUnique({
    where: { id },
  });
};

export const deleteGira = async (id: number) => {
  const exists = await prisma.gira.findUnique({
    where: { id },
  });

  if (!exists) {
    throw new Error("Gira não encontrada");
  }

  await prisma.gira.delete({
    where: { id },
  });

 // return { message: "Gira deletada com sucesso" };
};