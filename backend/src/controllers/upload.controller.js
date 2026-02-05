import fs from "fs";
import path from "path";

export const salvarFotos = async (req, res) => {
  const { planta_id } = req.body;
  const files = req.files;

  if (!planta_id || !files?.length) {
    return res.status(400).json({ error: "Dados inválidos" });
  }

  const db = req.db;

  try {
    for (const file of files) {
      await db.execute(
        "INSERT INTO plantas_fotos (planta_id, arquivo) VALUES (?, ?)",
        [planta_id, file.filename]
      );
    }

    res.json({ message: "Imagens enviadas com sucesso" });
  } catch (err) {
    res.status(500).json(err);
  }
};
