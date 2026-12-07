const { Sequelize } = require('sequelize')
const path = require('path')
require('dotenv').config()

let sequelize

if (process.env.NODE_ENV === 'test') {
    // use a separate database so tests dont change real feedback
    sequelize = new Sequelize({
        dialect: 'sqlite',
        storage: path.join(__dirname, '..', 'test_feedback.sqlite'),
        logging: false
    })
} else if (process.env.DATABASE_URL) {
    // connect to the azure database
    sequelize = new Sequelize(process.env.DATABASE_URL, {
        dialect: 'postgres',
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: true
            }
        },
        logging: console.log
    })
} else {
    // use sqlite when running locally without azure
    sequelize = new Sequelize({
        dialect: 'sqlite',
        storage: path.join(__dirname, '..', 'feedback.sqlite'),
        logging: console.log
    })
}

module.exports = sequelize
