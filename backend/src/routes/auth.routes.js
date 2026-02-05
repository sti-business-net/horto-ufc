import express from "express";
import multer from "multer";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import { getEmbedding } from "../services/face.service.js";

const router = express.Router();
const upload = multer({
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

/**
 * ============================
 * POST /api/auth/register-face
 * ============================
 */
router.post("/register-face", upload.single("foto"), async (req, res) => {
  console.log("📸 [AUTH] Cadastro facial recebido");

  try {
    /* Validações */
    if (!req.file) {
      return res.status(400).json({ error: "Foto não enviada" });
    }

    const { nome } = req.body;
    if (!nome) {
      return res.status(400).json({ error: "Nome é obrigatório" });
    }

    /* Geração do embedding */
    const embedding = await getEmbedding(req.file.buffer);

    if (!embedding || embedding.length !== 128) {
      console.error("❌ Embedding inválido");
      return res.status(400).json({ error: "Rosto não detectado" });
    }

    console.log("🧠 Embedding gerado com 128 dimensões");

    /* Gravação no banco */
    const [result] = await pool.execute(
      `
      INSERT INTO usuarios (nome, face_embedding)
      VALUES (?, ?)
      `,
      [nome, JSON.stringify(embedding)]
    );

    console.log("✅ Face cadastrada | ID:", result.insertId);

    res.json({
      success: true,
      id: result.insertId,
      message: "Face cadastrada com sucesso"
    });

  } catch (err) {
    console.error("❌ Erro no cadastro facial:", err);
    res.status(500).json({
      success: false,
      error: "Erro interno ao cadastrar face"
    });
  }
});

/**
 * ============================
 * POST /api/auth/login-face
 * ============================
 */
router.post("/login-face", upload.single("foto"), async (req, res) => {
  console.log("🔐 [AUTH] Login facial recebido");

  try {
    if (!req.file) {
      return res.status(400).json({ error: "Foto não enviada" });
    }

    const embedding = await getEmbedding(req.file.buffer);

    if (!embedding || embedding.length !== 128) {
      return res.status(400).json({ error: "Rosto não detectado" });
    }

    const [users] = await pool.execute(
      "SELECT id, nome, face_embedding FROM usuarios"
    );

    if (!users.length) {
      return res.status(401).json({ auth: false });
    }

    /* Distância Euclidiana */
    function euclideanDistance(a, b) {
      return Math.sqrt(
        a.reduce((sum, val, i) => sum + (val - b[i]) ** 2, 0)
      );
    }

    for (const user of users) {
      const stored = JSON.parse(user.face_embedding);
      const distance = euclideanDistance(stored, embedding);

      if (distance < 0.6) {
        console.log("✅ Usuário autenticado:", user.nome);

        const token = jwt.sign(
          { id: user.id, nome: user.nome },
          process.env.JWT_SECRET,
          { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        return res.json({
          auth: true,
          token,
          user: {
            id: user.id,
            nome: user.nome
          }
        });
      }
    }

    console.warn("❌ Nenhuma face compatível encontrada");
    res.status(401).json({ auth: false });

  } catch (err) {
    console.error("❌ Erro no login facial:", err);
    res.status(500).json({ error: "Erro interno no login facial" });
  }
});

/**
 * 🔥 EXPORT DEFAULT (OBRIGATÓRIO)
 */
export default router;
