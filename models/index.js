const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

// PostgreSQL in Azure, SQLite locally
const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: true
        }
      },
      logging: console.log
    })
  : new Sequelize({
      dialect: 'sqlite',
      storage: path.join(__dirname, '..', 'feedback.sqlite'),
      logging: console.log
    });

module.exports = sequelize;