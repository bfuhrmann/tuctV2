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
const express_1 = require("express");
const controller = __importStar(require("../controllers/gira.controller"));
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   - name: Giras
 *     description: Endpoints de giras
 */
/**
 * @swagger
 * /giras:
 *   get:
 *     summary: Listar giras (com filtros)
 *     description: Filtra por date (YYYY-MM-DD) OU por month+year. Sem parâmetros retorna todas.
 *     tags:
 *       - Giras
 *     parameters:
 *       - in: query
 *         name: date
 *         required: false
 *         description: Dia específico
 *         schema:
 *           type: string
 *           format: date
 *           example: "2026-04-10"
 *       - in: query
 *         name: month
 *         required: false
 *         description: Mês de 1 a 12
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 4
 *       - in: query
 *         name: year
 *         required: false
 *         description: Ano
 *         schema:
 *           type: integer
 *           example: 2026
 *     responses:
 *       "200":
 *         description: Sucesso
 *       "500":
 *         description: Erro interno
 */
router.get("/", controller.getGiras);
/**
 * @swagger
 * /giras/today:
 *   get:
 *     summary: Listar giras de hoje
 *     description: Não precisa de parâmetros. Usa a data atual America/Sao_Paulo.
 *     tags:
 *       - Giras
 *     responses:
 *       "200":
 *         description: Sucesso
 *       "500":
 *         description: Erro interno
 */
router.get("/today", controller.getGirasToday);
/**
 * @swagger
 * /giras/month:
 *   get:
 *     summary: Listar giras do mês atual
 *     description: Não precisa de parâmetros. Usa mês e ano atuais.
 *     tags:
 *       - Giras
 *     responses:
 *       "200":
 *         description: Sucesso
 *       "500":
 *         description: Erro interno
 */
router.get("/month", controller.getGirasCurrentMonth);
/**
 * @swagger
 * /giras/criar:
 *   post:
 *     summary: Criar uma ou múltiplas giras
 *     tags:
 *       - Giras
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             oneOf:
 *               - $ref: '#/components/schemas/GiraInput'
 *               - type: array
 *                 items:
 *                   $ref: '#/components/schemas/GiraInput'
 *     responses:
 *       201:
 *         description: Sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.post("/criar", controller.createGira);
/**
 * @swagger
 * /giras/{id}:
 *   put:
 *     summary: Atualizar gira
 *     tags:
 *       - Giras
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID da gira
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               imageGira:
 *                 type: string
 *               dateGira:
 *                 type: string
 *                 format: date-time
 *               isPublic:
 *                 type: boolean
 *               confirmGira:
 *                 type: boolean
 *     responses:
 *       "200":
 *         description: Gira atualizada com sucesso
 *       "404":
 *         description: Gira não encontrada
 *       "500":
 *         description: Erro interno
 */
router.put("/:id", controller.updateGira);
/**
 * @swagger
 * /giras/{id}:
 *   delete:
 *     summary: Deletar gira
 *     tags:
 *       - Giras
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID da gira
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       "200":
 *         description: Gira deletada com sucesso
 *       "404":
 *         description: Gira não encontrada
 *       "500":
 *         description: Erro interno
 */
router.delete("/:id", controller.deleteGira);
exports.default = router;
