require('dotenv').config()

module.exports = {
  PG_DB: process.env.POSTGRES_DB, 
  PG_USER: process.env.POSTGRES_USER, 
  PG_PW: process.env.POSTGRES_PASSWORD,
  PG_HOST: process.env.POSTGRES_HOST,
  PG_PORT: process.env.POSTGRES_PORT,
  PORT: process.env.PORT || 3000,
  SECRET: process.env.JWT_SECRET
}