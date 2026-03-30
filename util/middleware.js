const jwt = require('jsonwebtoken')
const { ValidationError, UniqueConstraintError, DatabaseError } = require('sequelize')
const { SECRET } = require('./config')

const errorHandler = async (error, req, res, next) => {
    // console.log(`Error Handler: ${error.message}`)
    if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
        return res.status(422).json({ "message": error.message })
    }
    
    if (error instanceof DatabaseError) {
        return res.status(500).json({ "message": error.message })
    } 
    
    // default -- for now
    return res.status(500).json({ "message": error.message })
}

const tokenExtractor = async (req, res, next) => {
    // but i think the better pattern would be to only apply the middleware to those routers that need it
    if (req.method === 'GET' || req.path === '/api/reset' || req.path == '/api/users' || req.path === '/api/login' || (req.method === 'PUT' && req.path.startsWith('/api/blogs'))) {
        return next()
    }
    
    const authorization = req.get('authorization')
    if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
        try {
        req.decodedToken = jwt.verify(authorization.substring(7), SECRET)
        } catch{
        return res.status(401).json({ error: 'token invalid' })
        }
    }  else {
        return res.status(401).json({ error: 'token missing' })
    }
    next()
}

module.exports = { errorHandler, tokenExtractor }