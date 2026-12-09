import { Router } from "express";
import * as headController from "../controllers/head.controllers.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @openapi
 * /heads:
 *   get:
 *     tags: [Heads]
 *     summary: Obtener todos los heads
 *     responses:
 *       200:
 *         description: Lista de heads
 *   post:
 *     tags: [Heads]
 *     summary: Crear un head (requiere token)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Head creado
 */
router.get("/", headController.getAll);
router.post("/", verifyToken, headController.create);

/**
 * @openapi
 * /heads/{id}:
 *   get:
 *     tags: [Heads]
 *     summary: Obtener un head por ID
 *     responses:
 *       200:
 *         description: Head encontrado
 *   put:
 *     tags: [Heads]
 *     summary: Actualizar un head (requiere token)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Head actualizado
 *   delete:
 *     tags: [Heads]
 *     summary: Eliminar un head (requiere token)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       204:
 *         description: Head eliminado
 */
router.get("/:id", headController.getById);
router.put("/:id", verifyToken, headController.update);
router.delete("/:id", verifyToken, headController.remove);

export default router;
