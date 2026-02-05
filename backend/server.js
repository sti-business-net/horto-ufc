import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import plantsRoutes from "./routes/plants.js";

dotenv.config();

const app = express();

/* ==========================
   CORS (OBRIGATÓRIO PARA BROWSER)
========================== */
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());

/* ==========================
   ROTAS
========================== */
app.use("/auth", authRoutes);
app.use("/api/plants", plantsRoutes);

/* ==========================
   ROTA DE TESTE
========================== */
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

/* ==========================
   START SERVER
========================== */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Backend rodando na porta ${PORT}`);
});
