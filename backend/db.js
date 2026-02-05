import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST || "postgres",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "horto_user",
  password: process.env.DB_PASSWORD || "horto_pass",
  database: process.env.DB_NAME || "horto",
});

pool.on("connect", () => {
  console.log("🟢 Conectado ao PostgreSQL");
});

pool.on("error", (err) => {
  console.error("🔴 Erro inesperado no PostgreSQL", err);
  process.exit(1);
});

export default pool;
