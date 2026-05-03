
import { Router } from "express";
import * as controller from "../controllers/poll.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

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
router.post("/", authMiddleware, controller.createPoll);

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
router.post("/:id/vote", authMiddleware, controller.votePoll);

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

router.delete("/:id", authMiddleware, controller.deletePoll);

export default router;