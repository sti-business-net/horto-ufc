import express from "express";
import pool from "../db.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * =================================================
 * 🌱 LISTAR PLANTAS (COM BUSCA OPCIONAL)
 * GET /api/plants?search=texto
 * =================================================
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const { search } = req.query;

    let query = `
      SELECT *
      FROM plants
      ORDER BY id DESC
    `;
    let params = [];

    if (search && search.trim() !== "") {
      query = `
        SELECT *
        FROM plants
        WHERE
          nome ILIKE $1
          OR nome_cientifico ILIKE $1
        ORDER BY id DESC
      `;
      params = [`%${search}%`];
    }

    const result = await pool.query(query, params);
    return res.json(result.rows);
  } catch (err) {
    console.error("❌ Erro ao listar plantas:", err);
    return res.status(500).json({ message: "Erro ao listar plantas" });
  }
});

/**
 * =================================================
 * 🌱 BUSCAR PLANTA POR ID
 * GET /api/plants/:id
 * =================================================
 */
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM plants WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Planta não encontrada" });
    }

    return res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Erro ao buscar planta:", err);
    return res.status(500).json({ message: "Erro ao buscar planta" });
  }
});

/**
 * =================================================
 * 🌱 CRIAR NOVA PLANTA
 * POST /api/plants
 * =================================================
 */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      nome,
      nome_cientifico = "",
      descricao = "",
      indicacoes = "",
      modo_uso = "",
    } = req.body;

    if (!nome || nome.trim() === "") {
      return res.status(400).json({
        message: "O nome da planta é obrigatório",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO plants
        (nome, nome_cientifico, descricao, indicacoes, modo_uso)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [nome, nome_cientifico, descricao, indicacoes, modo_uso]
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Erro ao criar planta:", err);
    return res.status(500).json({ message: "Erro ao criar planta" });
  }
});

/**
 * =================================================
 * 🌱 ATUALIZAR PLANTA
 * PUT /api/plants/:id
 * =================================================
 */
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nome,
      nome_cientifico = "",
      descricao = "",
      indicacoes = "",
      modo_uso = "",
    } = req.body;

    if (!nome || nome.trim() === "") {
      return res.status(400).json({
        message: "O nome da planta é obrigatório",
      });
    }

    const result = await pool.query(
      `
      UPDATE plants SET
        nome = $1,
        nome_cientifico = $2,
        descricao = $3,
        indicacoes = $4,
        modo_uso = $5
      WHERE id = $6
      RETURNING *
      `,
      [nome, nome_cientifico, descricao, indicacoes, modo_uso, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Planta não encontrada" });
    }

    return res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Erro ao atualizar planta:", err);
    return res.status(500).json({ message: "Erro ao atualizar planta" });
  }
});

/**
 * =================================================
 * 🌱 EXCLUIR PLANTA
 * DELETE /api/plants/:id
 * =================================================
 */
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM plants WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Planta não encontrada" });
    }

    return res.status(204).send();
  } catch (err) {
    console.error("❌ Erro ao excluir planta:", err);
    return res.status(500).json({ message: "Erro ao excluir planta" });
  }
});

export default router;
