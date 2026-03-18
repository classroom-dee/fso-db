require('dotenv').config()
const { Sequelize, QueryTypes, Model, DataTypes } = require('sequelize')
const express = require('express')
const app = express()
app.use(express.json())    

const sequelize = new Sequelize(
    process.env.POSTGRES_DB, process.env.POSTGRES_USER, process.env.POSTGRES_PASSWORD,
    {
        host: process.env.HOST,
        dialect: 'postgres',
    }
)

class Blog extends Model {}
Blog.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    author: {
        type: DataTypes.TEXT
    },
    url: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    title: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    likes: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    sequelize,
    underscored: true,
    timestamps: false,
    modelName: 'blog'
})

app.get('/api/blogs', async (req, res) => {
    try {
        // await sequelize.authenticate()
        // const blogs = await sequelize.query("SELECT * FROM blogs", { type: QueryTypes.SELECT })
        // console.log(blogs)
        const blogs = await Blog.findAll()
        res.json(blogs)
    } catch (e) {
        console.log(`Nope: ${e}`)
    } 
})

app.post('/api/blogs', async (req, res) => {
    try {
        const blog = await Blog.create({
            author: req.body.author,
            url: req.body.url,
            title: req.body.title,
            likes: req.body.likes
        })
        res.json(blog)
    } catch (e) {
        console.log(`POST error: ${e}`)
    }
})

app.delete('/api/blogs/:id', async (req, res) => {
    try {
        const id = req.params.id
        await Blog.destroy({
            where: {
                id: id
            }
        })  
        res.status(204).end()
    } catch (e) {
        console.log(`Nope: ${e}`)
    }
})

app.listen(3000, () => {
    console.log('Server running on port 3000')
})
