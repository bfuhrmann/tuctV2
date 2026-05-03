import { Request, Response } from "express";
import * as giraService from "../services/gira.service";
import { successResponse } from "../utils/response";

const todayISO = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' }); // 2026-04-12

export const getGiras = async (req: Request, res: Response) => {
  try {
    const { month, year, date } = req.query;

    let data;

    if (date) {
      data = await giraService.getByDay(date as string);
    } else if (month && year) {
      data = await giraService.getByMonth(Number(year), Number(month));
    } else {
      data = await giraService.getAll();
    }

    // aqui o helper decide a mensagem sozinho
    return successResponse(res, data);
  } catch (err) {
    return res.status(500).json({
      success: false,
      status: 500,
      message: 'Erro ao buscar giras',
    });
  }
};


export const getGirasToday = async (_req: Request, res: Response) => {
  try {
    const date = todayISO();
    const data = await giraService.getByDay(date);
    return successResponse(res, data);
  } catch (err) {
    return res.status(500).json({ 
      success: false, 
      status: 500, 
      message: 'Erro ao buscar giras de hoje' 
    });
  }
};


// NOVO: mês atual
export const getGirasCurrentMonth = async (_req: Request, res: Response) => {
  try {
    const [year, month] = todayISO().split('-').map(Number); // 2026, 4
    const data = await giraService.getByMonth(year, month);
    return successResponse(res, data);
  } catch (err) {
    return res.status(500).json({ 
      success: false, 
      status: 500, 
      message: 'Erro ao buscar giras do mês' 
    });
  }
};


export const createGira = async (req: Request, res: Response)=>{
  try{
    const payload = req.body;
    let data;

    if(Array.isArray(payload)){
      data = await giraService.createMany(payload);
      return successResponse(res,data, 201);
    }
    data = await giraService.create(payload);
    return successResponse(res,data,201);
  }catch(err){
    return res.status(500).json({
      success: false,
      status: 500,
      message: "Erro ao criar gira."
    });
  }
};

/*export const createGira = async (req: Request, res: Response)=>{
  try{
    const data = await giraService.create(req.body);
    return successResponse(res, data, 201);
  }catch(err){
    return res.status(500).json({
      success : false,
      status : 500,
      message : "Erro ao criar gira",
    });
  }
};*/


export const updateGira = async (req: Request, res: Response)=>{
  try{
    const id = Number(req.params.id);
    const data = await giraService.update(id, req.body);
    return successResponse(res, data)
  }catch(err:any){
    return res.status(400).json({
      success: false,
      status: 400,
      message: err.message || "Erro ao atualizar gira",
    });
  }
};


export const deleteGira = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const data = await giraService.deleteGira(id);

    return successResponse(res, data);
  } catch (err: any) {
    return res.status(404).json({
      success: false,
      status: 404,
      message: err.message || "Erro ao deletar gira",
    });
  }
};