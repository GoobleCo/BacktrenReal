import { Router } from "express";
import * as authController from "../controllers/auth.controllers.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @openapi
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Registrar un usuario nuevo
 *     description: Guarda la contraseña encriptada con bcrypt y devuelve un token JWT.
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
 *                 example: juan@example.com
 *               username:
 *                 type: string
 *                 example: juan
 *               password:
 *                 type: string
 *                 example: secreto123
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario creado, con su token
 *       400:
 *         description: Faltan datos o la contraseña es muy corta
 *       409:
 *         description: Email o username ya registrados
 */
router.post("/register", authController.register);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Iniciar sesión
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: juan@example.com
 *               password:
 *                 type: string
 *                 example: secreto123
 *     responses:
 *       200:
 *         description: Login correcto, devuelve el token
 *       401:
 *         description: Email o contraseña incorrectos
 */
router.post("/login", authController.login);

/**
 * @openapi
 * /auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Ver el usuario logueado
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Datos del usuario dueño del token
 *       401:
 *         description: Falta el token o no es válido
 */
router.get("/me", verifyToken, authController.me);

export default router;
