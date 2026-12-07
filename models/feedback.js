const { DataTypes } = require('sequelize');
const sequelize = require('./index');

// this is where all the student feedback goes
const Feedback = sequelize.define('Feedback', {

  // name and email are optional, so no pressure
  name: {
    type: DataTypes.STRING,
    allowNull: true
  },

  email: {
    type: DataTypes.STRING,
    allowNull: true
  },

  // sqlite stores this as 1 or 0
  current_student: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  },

  // the actual feedback the student submitted
  comments: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      // dont allow empty feedback
      notEmpty: true
    },
    validate: {
      // dont allow empty feedback
      notEmpty: true
    }
  },

  // gemini will figure out which department gets this
  department: {
    type: DataTypes.STRING,
    allowNull: true
  }

});

module.exports = Feedback;