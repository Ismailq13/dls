const { Pool } = require("pg");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const fs = require("fs");
const path = require("path");

async function migrate() {
  const sql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  await pool.query(sql);
}

module.exports = { pool, migrate };
