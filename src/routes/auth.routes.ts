import { Router } from "express";
import * as controller from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { hasPermission } from "../middlewares/permission.middleware";

const router = Router();



/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registrar novo usuário
 *     description: Cria um novo usuário no sistema
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterInput'
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data:
 *                 id: 1
 *                 name: João Silva
 *                 email: joao@email.com
 *                 role: USER
 *       400:
 *         description: Dados inválidos
 *       409:
 *         description: Email já cadastrado
 */
router.post("/register", controller.register);
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login do usuário
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login realizado com sucesso
 */
router.post("/login", controller.login);


/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout do usuário
 *     description: Invalida o refresh token do usuário (logout real)
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *     responses:
 *       200:
 *         description: Logout realizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Logout realizado com sucesso
 *       400:
 *         description: Requisição inválida
 *       401:
 *         description: Não autorizado
 */
router.post("/logout", controller.logout);

/**
 * @swagger
 * /auth/me:
 *   delete:
 *     summary: Deletar conta do usuário
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuário deletado com sucesso
 */
router.delete("/delete-me", authMiddleware, controller.deleteAccount);



/**
 * @swagger
 * /auth/{id}:
 *   delete:
 *     summary: Deletar usuário por ID
 *     description: Remove um usuário do sistema (requer permissão DELETE_USER)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário a ser deletado
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Usuário deletado com sucesso
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               status: 200
 *               data:
 *                 message: Usuário deletado com sucesso
 *       401:
 *         description: Não autenticado (token inválido ou ausente)
 *       403:
 *         description: Sem permissão para deletar usuário
 *       404:
 *         description: Usuário não encontrado
 */
router.delete(
  "/:id",
  authMiddleware,
  hasPermission("DELETE_USER"),
  controller.deleteUserById
);

export default router;