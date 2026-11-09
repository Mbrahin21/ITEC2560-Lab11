const { Sequelize } = require('sequelize');
const path = require('path');

// setting up sqlite so we can actually save the feedback
const sequelize = new Sequelize({
  dialect: 'sqlite',

  // keeping the database file in our project folder
  storage: path.join(__dirname, '..', 'feedback.sqlite'),

  // no need for sql logs spamming the terminal
  logging: false
});

module.exports = sequelize;