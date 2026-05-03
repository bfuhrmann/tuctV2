import { Router } from 'express';
import * as controller from '../controllers/gira.controller';

const router = Router();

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

export default router;