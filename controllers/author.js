const router = require('express').Router()
const { Op, FindOptions } = require('sequelize')
const { Blog } = require('../models')
const { sequelize } = require('../util/db')


const authorSorter = async (req, res, next) => {
  try{
    // for maybe-later expansion
    const keyword = req.query.search
    // iLike for case insensitive filter
    /** @type {FindOptions} */
    const predicate = {
      group: 'author',
      attributes: [
        'author',
        [sequelize.fn('COUNT', sequelize.col('id')), 'articles'],
        [sequelize.fn('SUM', sequelize.col('likes')), 'likes'],
        // { exclude: ['userId'] },
        
      ],
      order: [['likes', 'DESC']]
    }
    const authors = await Blog.findAll(predicate)
    req.authors = authors
    next()
  } catch (err) {
    return next(err)
  }
}


router.get('/', authorSorter, async (req, res) => {
  res.json(req.authors)
})

// router.post('/', async (req, res, next) => {
//   try {
//     const user = await User.findByPk(req.decodedToken.id)
//     if (!user) {
//       return res.status(401).json({ message: "No hacking 😭" })
//     }
//     const blog = await Blog.create({
//         ...req.body,
//         userId: user.id,
//     })
//     res.json(blog)
//   } catch(error) {
//     next(error)
//   }
// })

// router.get('/:id', blogFinder, async (req, res) => {
//   res.json(req.blog)
// })

// // that's weird
// router.delete('/:id', blogFinder, async (req, res) => {
//   const user = await User.findByPk(req.decodedToken.id)
//   const [blog] = await user.getBlogs({
//     where: { id: req.params.id }
//   })
//   if (!blog) {
//     return res.status(404).json({ error: 'blog not found'})
//   }
//   await blog.destroy()
//   res.status(204).end()
// })


// router.put('/:id', blogFinder, async (req, res, next) => {
//   const blog = req.blog
//   try {
//     blog.likes = req.body.likes
//     await blog.save()
//     res.json(blog)
//   } catch (e) {
//     next(e)
//   }
// })

module.exports = router