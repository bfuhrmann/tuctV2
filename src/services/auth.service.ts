import { prisma } from "../config/prisma";
import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken
} from "../utils/auth";



export const register = async (data: any) => {
  const userExists = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (userExists) {
    throw new AppError("Email já cadastrado", 409);
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await prisma.user.create({
    data: {
      ...data,
      password: hashedPassword,
    },
  });

  return user;
};

export const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) throw new AppError("Credenciais inválidas", 401);

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError("Credenciais inválidas", 401);

  const payload = {
    id: user.id,
    role: user.role,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  return { user, accessToken, refreshToken };
};


export const refresh = async (token: string) => {
  const stored = await prisma.refreshToken.findUnique({
    where: { token },
  });

  if (!stored) throw new AppError("Refresh token inválido", 403);

  const payload: any = verifyRefreshToken(token);

  const newAccessToken = generateAccessToken({
    id: payload.id,
    role: payload.role,
  });

  return { accessToken: newAccessToken };
};

export const logout = async (token: string) => {
  await prisma.refreshToken.deleteMany({
    where: { token },
  });

  return { message: "Logout realizado com sucesso" };
};


export const deleteUser = async (userId: number) => {
  // Remove tokens primeiro
  await prisma.refreshToken.deleteMany({
    where: { userId },
  });

  // Remove usuário
  await prisma.user.delete({
    where: { id: userId },
  });

  return { message: "Usuário deletado com sucesso" };
};