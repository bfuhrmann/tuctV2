"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGira = exports.updateGira = exports.createGira = exports.getGirasCurrentMonth = exports.getGirasToday = exports.getGiras = void 0;
const giraService = __importStar(require("../services/gira.service"));
const response_1 = require("../utils/response");
const todayISO = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' }); // 2026-04-12
const getGiras = async (req, res) => {
    try {
        const { month, year, date } = req.query;
        let data;
        if (date) {
            data = await giraService.getByDay(date);
        }
        else if (month && year) {
            data = await giraService.getByMonth(Number(year), Number(month));
        }
        else {
            data = await giraService.getAll();
        }
        // aqui o helper decide a mensagem sozinho
        return (0, response_1.successResponse)(res, data);
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            status: 500,
            message: 'Erro ao buscar giras',
        });
    }
};
exports.getGiras = getGiras;
const getGirasToday = async (_req, res) => {
    try {
        const date = todayISO();
        const data = await giraService.getByDay(date);
        return (0, response_1.successResponse)(res, data);
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            status: 500,
            message: 'Erro ao buscar giras de hoje'
        });
    }
};
exports.getGirasToday = getGirasToday;
// NOVO: mês atual
const getGirasCurrentMonth = async (_req, res) => {
    try {
        const [year, month] = todayISO().split('-').map(Number); // 2026, 4
        const data = await giraService.getByMonth(year, month);
        return (0, response_1.successResponse)(res, data);
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            status: 500,
            message: 'Erro ao buscar giras do mês'
        });
    }
};
exports.getGirasCurrentMonth = getGirasCurrentMonth;
const createGira = async (req, res) => {
    try {
        const payload = req.body;
        let data;
        if (Array.isArray(payload)) {
            data = await giraService.createMany(payload);
            return (0, response_1.successResponse)(res, data, 201);
        }
        data = await giraService.create(payload);
        return (0, response_1.successResponse)(res, data, 201);
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            status: 500,
            message: "Erro ao criar gira."
        });
    }
};
exports.createGira = createGira;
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
const updateGira = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const data = await giraService.update(id, req.body);
        return (0, response_1.successResponse)(res, data);
    }
    catch (err) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: err.message || "Erro ao atualizar gira",
        });
    }
};
exports.updateGira = updateGira;
const deleteGira = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const data = await giraService.deleteGira(id);
        return (0, response_1.successResponse)(res, data);
    }
    catch (err) {
        return res.status(404).json({
            success: false,
            status: 404,
            message: err.message || "Erro ao deletar gira",
        });
    }
};
exports.deleteGira = deleteGira;
