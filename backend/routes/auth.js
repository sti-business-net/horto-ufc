import express from "express";
import jwt from "jsonwebtoken";
import pool from "../db.js";

const router = express.Router();

/**
 * ===============================
 * 🔐 LOGIN
 * POST /auth/login
 * ===============================
 */
router.post("/login", async (req, res) => {
  try {
    const { usuario, senha } = req.body;

    if (!usuario || !senha) {
      return res.status(400).json({
        message: "Usuário e senha são obrigatórios",
      });
    }

    const result = await pool.query(
      "SELECT id, usuario, senha, role FROM users WHERE usuario = $1 AND active = true",
      [usuario]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const user = result.rows[0];

    // ⚠️ Simples (sem bcrypt por enquanto)
    if (senha !== user.senha) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const token = jwt.sign(
      {
        usuario: user.usuario,
        role: user.role,
      },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "2h" }
    );

    return res.json({ token });
  } catch (err) {
    console.error("❌ Erro no login:", err);
    return res.status(500).json({ message: "Erro interno no login" });
  }
});

export default router;
