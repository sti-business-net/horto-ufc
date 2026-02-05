import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// GET /api/plantas
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM plantas ORDER BY id DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Erro ao listar plantas:", err);
    res.status(500).json({ error: "Erro ao buscar plantas" });
  }
});

// POST /api/plantas
router.post("/", async (req, res) => {
  try {
    const { nome_popular, nome_cientifico, uso_medicinal } = req.body;

    if (!nome_popular) {
      return res.status(400).json({ error: "Nome popular é obrigatório" });
    }

    const [result] = await pool.execute(
      "INSERT INTO plantas (nome_popular, nome_cientifico, uso_medicinal) VALUES (?, ?, ?)",
      [nome_popular, nome_cientifico, uso_medicinal]
    );

    res.status(201).json({
      id: result.insertId,
      message: "Planta cadastrada com sucesso"
    });
  } catch (err) {
    console.error("Erro ao inserir planta:", err);
    res.status(500).json({ error: "Erro ao inserir planta" });
  }
});

// GET /api/plantas/:id/fotos
router.get("/:id/fotos", async (req, res) => {
  try {
    const plantaId = req.params.id;

    const [rows] = await pool.execute(
      "SELECT id, arquivo FROM plantas_fotos WHERE planta_id = ?",
      [plantaId]
    );

    res.json(rows);
  } catch (err) {
    console.error("Erro ao listar fotos:", err);
    res.status(500).json({ error: "Erro ao listar fotos" });
  }
});

export default router;
