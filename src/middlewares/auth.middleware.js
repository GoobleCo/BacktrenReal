import jwt from "jsonwebtoken";
import { config } from "../config.js";

// Verifica el token que llega en el header: Authorization: Bearer <token>
export const verifyToken = (req, res, next) => {
  const header = req.headers.authorization || "";
  const [type, token] = header.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "Token requerido" });
  }

  try {
    // Si el token es válido, guardamos los datos del usuario para los siguientes pasos
    req.user = jwt.verify(token, config.jwtSecret);
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido o vencido" });
  }
};

// Solo deja pasar si el usuario logueado es el mismo que el de la URL (/users/:id)
export const isSelf = (req, res, next) => {
  if (String(req.user.id) !== String(req.params.id)) {
    return res.status(403).json({ message: "Solo podés modificar tu propio usuario" });
  }
  next();
};
