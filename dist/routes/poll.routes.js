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
const controller = __importStar(require("../controllers/poll.controller"));
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   - name: Polls
 *     description: Sistema de enquetes
 */
/**
 * @swagger
 * /polls:
 *   post:
 *     summary: Criar enquete
 *     tags:
 *       - Polls
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question
 *               - options
 *             properties:
 *               question:
 *                 type: string
 *                 example: Qual gira você prefere?
 *               options:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["Oxum", "Ogum"]
 *               description:
 *                 type: string
 *               endsAt:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       "201":
 *         description: Criado
 */
router.post("/", auth_middleware_1.authMiddleware, controller.createPoll);
/**
 * @swagger
 * /polls:
 *   get:
 *     summary: Listar enquetes
 *     tags:
 *       - Polls
 *     responses:
 *       "200":
 *         description: Sucesso
 */
router.get("/", controller.getPolls);
/**
 * @swagger
 * /polls/{id}:
 *   get:
 *     summary: Detalhe da enquete
 *     tags:
 *       - Polls
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       "200":
 *         description: Sucesso
 */
router.get("/:id", controller.getPoll);
/**
 * @swagger
 * /polls/{id}/vote:
 *   post:
 *     summary: Votar
 *     tags:
 *       - Polls
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - optionId
 *             properties:
 *               optionId:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: Voto registrado
 */
router.post("/:id/vote", auth_middleware_1.authMiddleware, controller.votePoll);
/**
 * @swagger
 * /polls/{id}/results:
 *   get:
 *     summary: Resultados
 *     tags:
 *       - Polls
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       "200":
 *         description: Sucesso
 */
router.get("/:id/results", controller.getResults);
router.delete("/:id", auth_middleware_1.authMiddleware, controller.deletePoll);
exports.default = router;
