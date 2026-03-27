const router = require('express').Router()
const { Op } = require('sequelize')
const { Blog, User } = require('../models')

const blogFinder = async (req, res, next) => {
  try {
    const blog = await Blog.findByPk(req.params.id)
    if (!blog) {
        return res.status(404).end()
      }
      req.blog = blog
      next()
    } catch (err) {
      next(err)
    }
  }
  
const blogFilter = async (req, res, next) => {
  try{
    const keyword = req.query.search
    // iLike for case insensitive filter
    const predicate = {
      where: keyword
      ? {
        [Op.or]: [
          { title: { [Op.like]: `%${keyword}%` } },
          { author: { [Op.like]: `%${keyword}%` } },
        ]
      }
      : {},
      attributes: { exclude: ['userId'] },
      include: {
        model: User,
        attributes: ['name']
      },
      order: [
        ['likes', 'DESC']
      ]
    }
    const blogs = await Blog.findAll(predicate)
    req.blogs = blogs
    next()
  } catch (err) {
    return next(err)
  }
}


router.get('/', blogFilter, async (req, res) => {
  res.json(req.blogs)
})

router.post('/', async (req, res, next) => {
  try {
    const user = await User.findByPk(req.decodedToken.id)
    if (!user) {
      return res.status(401).json({ message: "No hacking 😭" })
    }
    const blog = await Blog.create({
        ...req.body,
        userId: user.id,
    })
    res.json(blog)
  } catch(error) {
    next(error)
  }
})

router.get('/:id', blogFinder, async (req, res) => {
  res.json(req.blog)
})

// that's weird
router.delete('/:id', blogFinder, async (req, res) => {
  const user = await User.findByPk(req.decodedToken.id)
  const [blog] = await user.getBlogs({
    where: { id: req.params.id }
  })
  if (!blog) {
    return res.status(404).json({ error: 'blog not found'})
  }
  await blog.destroy()
  res.status(204).end()
})


router.put('/:id', blogFinder, async (req, res, next) => {
  const blog = req.blog
  try {
    blog.likes = req.body.likes
    await blog.save()
    res.json(blog)
  } catch (e) {
    next(e)
  }
})

module.exports = router