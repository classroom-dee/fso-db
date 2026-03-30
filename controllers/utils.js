const router = require('express').Router()
const { User, Blog } = require('../models')


// healthcheck
router.get('/', async (req, res) => {
  res.status(200).send({"status": "healthy!"})
})


// reset
router.post('/api/reset', async (req, res) => {
  await User.truncate({ cascade: true, restartIdentity: true })
  await Blog.truncate({ cascade: true, restartIdentity: true })
  res.status(204).end()
})

module.exports = router