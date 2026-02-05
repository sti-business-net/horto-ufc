import { db } from "../config/db.js";

export async function listar(req, res) {
  const [rows] = await db.query("SELECT * FROM plantas ORDER BY id DESC");
  res.json(rows);
}

export async function criar(req, res) {
  const { nome_popular, nome_cientifico, uso_medicinal } = req.body;

  await db.query(
    "INSERT INTO plantas (nome_popular, nome_cientifico, uso_medicinal) VALUES (?,?,?)",
    [nome_popular, nome_cientifico, uso_medicinal]
  );

  res.status(201).json({ message: "Planta cadastrada" });
}
