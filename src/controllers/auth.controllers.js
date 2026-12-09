import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import * as userService from "../services/user.services.js";

const SALT_ROUNDS = 10;

// Arma el token con los datos básicos del usuario (nunca la contraseña)
const createToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, username: user.username },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );

export const register = async (req, res) => {
  try {
    const { email, username, password, first_name, last_name } = req.body;
    if (!email || !username || !password) {
      return res.status(400).json({ message: "'email', 'username' y 'password' son obligatorios" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "La contraseña debe tener al menos 6 caracteres" });
    }

    // Guardamos el hash, nunca la contraseña original
    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await userService.createUser({ email, username, password_hash, first_name, last_name });

    res.status(201).json({ user, token: createToken(user) });
  } catch (error) {
    // 23505 = violación de UNIQUE en PostgreSQL (email o username repetido)
    if (error.code === "23505") {
      return res.status(409).json({ message: "El email o el username ya están registrados" });
    }
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "'email' y 'password' son obligatorios" });
    }

    const user = await userService.getUserByEmail(email);
    // Mismo mensaje si no existe el email o si la contraseña está mal,
    // así no se puede averiguar qué emails están registrados
    const ok = user && (await bcrypt.compare(password, user.password_hash));
    if (!ok) {
      return res.status(401).json({ message: "Email o contraseña incorrectos" });
    }

    const { password_hash, ...publicUser } = user;
    res.json({ user: publicUser, token: createToken(user) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Devuelve el usuario dueño del token
export const me = async (req, res) => {
  try {
    const user = await userService.getUserById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
