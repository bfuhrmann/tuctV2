import { Request, Response } from "express";
import * as pollService from "../services/poll.service";
import { successResponse } from "../utils/response";

export const createPoll = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { question, options, description, endsAt } = req.body;
    const data = await pollService.create(question, options, userId, description, endsAt? new Date(endsAt) : undefined);
    return successResponse(res, data, 201);
  } catch (e: any) {
    return res.status(400).json({ success: false, status: 400, message: e.message });
  }
};

export const getPolls = async (_req: Request, res: Response) => {
  const data = await pollService.list();
  return successResponse(res, data);
};

export const getPoll = async (req: Request, res: Response) => {
  const data = await pollService.getById(Number(req.params.id));
  return successResponse(res, data || []);
};

export const votePoll = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const data = await pollService.vote(Number(req.params.id), Number(req.body.optionId), userId);
    return successResponse(res, data, 201);
  } catch (e: any) {
    const message = e.code === 'P2002'? 'Você já votou nesta enquete' : e.message;
    return res.status(400).json({ success: false, status: 400, message });
  }
};

export const getResults = async (req: Request, res: Response) => {
  const data = await pollService.results(Number(req.params.id));
  return successResponse(res, data || []);
};

export const deletePoll = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    await pollService.remove(Number(req.params.id), userId);
    return successResponse(res, { deleted: true });
  } catch (e: any) {
    return res.status(403).json({ success: false, status: 403, message: e.message });
  }
};