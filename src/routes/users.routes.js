import { Router } from "express";
import * as userController from "../controllers/users.controllers.js";
import { verifyToken, isSelf } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @openapi
 * /users:
 *   get:
 *     tags: [Users]
 *     summary: Obtener todos los usuarios
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *   post:
 *     tags: [Users]
 *     summary: Crear un usuario (la contraseña se guarda encriptada)
 *     description: Igual que /auth/register pero sin devolver token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, username, password]
 *             properties:
 *               email:
 *                 type: string
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario creado
 */
router.get("/", userController.getAll);
router.post("/", userController.create);

/**
 * @openapi
 * /users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Obtener un usuario por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *   put:
 *     tags: [Users]
 *     summary: Actualizar tu propio usuario (requiere token)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *   delete:
 *     tags: [Users]
 *     summary: Eliminar tu propio usuario (requiere token)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Usuario eliminado
 */
router.get("/:id", userController.getById);
router.put("/:id", verifyToken, isSelf, userController.update);
router.delete("/:id", verifyToken, isSelf, userController.remove);

export default router;
