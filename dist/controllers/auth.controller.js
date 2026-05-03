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
exports.deleteUserById = exports.deleteAccount = exports.logout = exports.login = exports.register = void 0;
const authService = __importStar(require("../services/auth.service"));
const register = async (req, res) => {
    const user = await authService.register(req.body);
    res.status(201).json({
        success: true,
        status: 201,
        data: user,
    });
};
exports.register = register;
const login = async (req, res) => {
    const { email, password } = req.body;
    const data = await authService.login(email, password);
    res.json({
        success: true,
        status: 200,
        data,
    });
};
exports.login = login;
const logout = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        const data = await authService.logout(refreshToken);
        res.json({
            success: true,
            status: 200,
            data,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.logout = logout;
const deleteAccount = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const data = await authService.deleteUser(userId);
        res.json({
            success: true,
            status: 200,
            data,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteAccount = deleteAccount;
const deleteUserById = async (req, res) => {
    const userId = Number(req.params.id);
    const data = await authService.deleteUser(userId);
    res.json({
        success: true,
        status: 200,
        data,
    });
};
exports.deleteUserById = deleteUserById;
