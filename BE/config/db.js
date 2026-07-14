require("dotenv").config();
const mysql = require("mysql2/promise");

let pool = null;

if (process.env.USE_DB === "true") {
  pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "myteam_library",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: "utf8mb4",
  });

  pool.getConnection()
    .then((conn) => {
      console.log("✅ MySQL Connected");
      conn.release();
    })
    .catch((err) => {
      console.error("❌ MySQL Error:", err.message);
      console.log("⚠️  Switching to Mock Mode automatically.");
    });
} else {
  console.log("📦 Running in Mock Mode (no MySQL required)");
}

module.exports = pool;