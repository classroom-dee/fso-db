require('dotenv').config()

const PG_DB = process.env.POSTGRES_DB
const PG_USER = process.env.POSTGRES_USER
const PG_PW = process.env.POSTGRES_PASSWORD
const PG_HOST = process.env.POSTGRES_HOST
const PG_PORT = process.env.POSTGRES_PORT
const DB_URL = `postgres://${PG_USER}:${PG_PW}@${PG_HOST}:${PG_PORT}/${PG_DB}`

module.exports = {
  PORT: process.env.PORT || 3001,
  SECRET: process.env.JWT_SECRET,
  DATABASE_URL: DB_URL
}