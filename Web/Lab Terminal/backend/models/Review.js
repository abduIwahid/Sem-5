const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Review model: a customer rates and reviews a book.
// customerId and bookId are foreign keys.
const Review = sequelize.define('Review', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  customerId: { type: DataTypes.INTEGER, allowNull: false },
  bookId: { type: DataTypes.INTEGER, allowNull: false },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1, max: 5, isInt: true },
  },
  comment: { type: DataTypes.TEXT, allowNull: false },
}, { tableName: 'reviews', timestamps: true });

module.exports = Review;
