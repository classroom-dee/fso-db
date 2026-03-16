require('dotenv').config()
const { Sequelize, QueryTypes, Model, DataTypes } = require('sequelize')
const express = require('express')
const app = express()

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


const main = async () => {
    try {
        // await sequelize.authenticate()
        // const blogs = await sequelize.query("SELECT * FROM blogs", { type: QueryTypes.SELECT })
        // console.log(blogs)
        const blogs = await Blog.findAll()
        console.log(blogs)
    } catch (e) {
        console.log(`Nope: ${e}`)
    } finally {
        await sequelize.close()
    }
}

main()