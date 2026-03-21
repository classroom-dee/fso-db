const Sequelize = require('sequelize')
const { PG_DB, PG_HOST, PG_PW, PG_USER, PG_PORT } = require('./config')

const sequelize = new Sequelize(
  `postgres://${PG_USER}:${PG_PW}@${PG_HOST}:${PG_PORT}/${PG_DB}`
)

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate()
    console.log('connected to the database')
  } catch (err) {
    console.log(`failed to connect to the database: ${err}`)
    return process.exit(1)
  }

  return null
}

module.exports = { connectToDatabase, sequelize }