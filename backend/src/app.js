import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import plantasRoutes from "./routes/plantas.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

/**
 * Resolver __dirname em ESModules
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Middlewares globais
 */
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Servir imagens enviadas (fotos das plantas)
 * URL: http://localhost:3000/uploads/arquivo.jpg
 */
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

/**
 * Rotas da API
 */
app.use("/api/plantas", plantasRoutes);
app.use("/api/plantas", uploadRoutes);
app.use("/api/auth", authRoutes);

/**
 * Health check (Docker / testes)
 */
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

/**
 * Rota raiz
 */
app.get("/", (req, res) => {
  res.send("🌿 API Horto Medicinal ativa");
});

export default app;
