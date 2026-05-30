const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST
})

module.exports = pool

console.log(pool.port)