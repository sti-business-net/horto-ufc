import express from "express";
import multer from "multer";
import pool from "../config/db.js";
import path from "path";

const router = express.Router();

const storage = multer.diskStorage({
  destination: "src/uploads/",
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + file.originalname;
    cb(null, unique);
  }
});

const upload = multer({ storage });

// POST /api/plantas/:id/fotos
router.post("/:id/fotos", upload.array("fotos", 10), async (req, res) => {
  try {
    const plantaId = req.params.id;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: "Nenhuma foto enviada" });
    }

    for (const file of files) {
      await pool.execute(
        "INSERT INTO plantas_fotos (planta_id, arquivo) VALUES (?, ?)",
        [plantaId, file.filename]
      );
    }

    res.json({ message: "Fotos enviadas com sucesso" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao enviar fotos" });
  }
});

export default router;
