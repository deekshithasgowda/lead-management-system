const { Pool } = require('pg');

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "lead_db",
  password: "postgres2005",
  port: 5432,
});

module.exports = pool;