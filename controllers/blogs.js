const router = require('express').Router()
const { Blog, User } = require('../models')

const blogFinder = async (req, res, next) => {
    req.blog = await Blog.findByPk(req.params.id)
    if (!req.blog) {
        return res.status(404).end()
    }
    next()
}


router.get('/', async (req, res) => {
  const blogs = await Blog.findAll({
    attributes: { exclude: ['userId'] },
    include: {
      model: User,
      attributes: ['name']
    }
  })
  res.json(blogs)
})

router.post('/', async (req, res, next) => {
  try {
    const user = await User.findByPk(req.decodedToken.id)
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
  const blog = await Blog.findByPk(req.params.id)
  if (blog) {
    res.json(blog)
  } else {
    res.status(404).end()
  }
})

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
  const blog = await Blog.findByPk(req.params.id)
  if (!blog) {
    res.status(404)
    return
  }
  try {
    blog.likes = req.body.likes
    await blog.save()
    res.json(blog)
  } catch (e) {
    next(e)
  }
})

module.exports = router