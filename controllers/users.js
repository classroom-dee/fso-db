const argon2 = require('argon2')
const router = require('express').Router()
const { tokenExtractor } = require('../util/middleware')
const { User, Blog } = require('../models')

router.get('/', async (req, res) => {
  const users = await User.findAll({
    include: {
      model: Blog,
      attributes: {
        exclude: ['userId']
      }
    }
  })
  res.json(users)
})

router.post('/', async (req, res, next) => {
  try {
    const hashed = {
      username: req.body.username,
      name: req.body.name,
      pwHash: await argon2.hash(req.body.password)
    }
    const user = await User.create(hashed)
    res.json(user)
  } catch(error) {
    // console.log(`CHECKING ERROR NAME: ${error.name}, ${error.constructor.name}`)
    next(error)
  }
})

router.put('/:username', async (req, res, next) => {
  try {
    const user = await User.findByPk(req.decodedToken.id)
    const [updatedCount, updatedRows] = await User.update({
      ...req.body,
      name: req.body.name
    }, { where: { id: user.id }, returning: true })
    res.json(updatedRows[0])
  } catch (err) {
    next(err)
  }
})

module.exports = router