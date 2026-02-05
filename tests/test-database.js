import mysql from "mysql2/promise";

async function testDatabase() {
  console.log("🔍 Testando MySQL...");

  const conn = await mysql.createConnection({
    host: "mysql",
    user: "horto_user",
    password: "senha_forte",
    database: "horto"
  });

  const [rows] = await conn.execute(
    "SELECT COUNT(*) AS total FROM plantas"
  );

  if (rows[0].total === 0) {
    console.error("❌ Nenhum registro encontrado na tabela plantas");
    process.exit(1);
  }

  console.log(`✅ MySQL OK — ${rows[0].total} registros encontrados`);
  process.exit(0);
}

testDatabase().catch(err => {
  console.error("❌ Erro no teste de banco:", err.message);
  process.exit(1);
});
