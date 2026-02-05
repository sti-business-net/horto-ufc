import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "mysql",
  user: process.env.DB_USER || "horto_user",
  password: process.env.DB_PASSWORD || "senha_forte",
  database: process.env.DB_NAME || "horto",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;
