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
exports.deletePoll = exports.getResults = exports.votePoll = exports.getPoll = exports.getPolls = exports.createPoll = void 0;
const pollService = __importStar(require("../services/poll.service"));
const response_1 = require("../utils/response");
const createPoll = async (req, res) => {
    try {
        const userId = req.user.id;
        const { question, options, description, endsAt } = req.body;
        const data = await pollService.create(question, options, userId, description, endsAt ? new Date(endsAt) : undefined);
        return (0, response_1.successResponse)(res, data, 201);
    }
    catch (e) {
        return res.status(400).json({ success: false, status: 400, message: e.message });
    }
};
exports.createPoll = createPoll;
const getPolls = async (_req, res) => {
    const data = await pollService.list();
    return (0, response_1.successResponse)(res, data);
};
exports.getPolls = getPolls;
const getPoll = async (req, res) => {
    const data = await pollService.getById(Number(req.params.id));
    return (0, response_1.successResponse)(res, data || []);
};
exports.getPoll = getPoll;
const votePoll = async (req, res) => {
    try {
        const userId = req.user.id;
        const data = await pollService.vote(Number(req.params.id), Number(req.body.optionId), userId);
        return (0, response_1.successResponse)(res, data, 201);
    }
    catch (e) {
        const message = e.code === 'P2002' ? 'Você já votou nesta enquete' : e.message;
        return res.status(400).json({ success: false, status: 400, message });
    }
};
exports.votePoll = votePoll;
const getResults = async (req, res) => {
    const data = await pollService.results(Number(req.params.id));
    return (0, response_1.successResponse)(res, data || []);
};
exports.getResults = getResults;
const deletePoll = async (req, res) => {
    try {
        const userId = req.user.id;
        await pollService.remove(Number(req.params.id), userId);
        return (0, response_1.successResponse)(res, { deleted: true });
    }
    catch (e) {
        return res.status(403).json({ success: false, status: 403, message: e.message });
    }
};
exports.deletePoll = deletePoll;
