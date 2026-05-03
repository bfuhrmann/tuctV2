import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service";
import { AuthRequest } from "../middlewares/auth.middleware";

export const register = async (req: Request, res: Response) => {
  const user = await authService.register(req.body);

  res.status(201).json({
    success: true,
    status: 201,
    data: user,
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const data = await authService.login(email, password);

  res.json({
    success: true,
    status: 200,
    data,
  });
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { refreshToken } = req.body;

    const data = await authService.logout(refreshToken);

    res.json({
      success: true,
      status: 200,
      data,
    });
  } catch (error) {
    next(error);
  }
};


export const deleteAccount = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user.id;

    const data = await authService.deleteUser(userId);

    res.json({
      success: true,
      status: 200,
      data,
    });
  } catch (error) {
    next(error);
  }
};


export const deleteUserById = async (req: Request, res: Response) => {
  const userId = Number(req.params.id);

  const data = await authService.deleteUser(userId);

  res.json({
    success: true,
    status: 200,
    data,
  });
};
