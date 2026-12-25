const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Q3: Book model with price and stock validation
const Book = sequelize.define('Book', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  author: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: { min: { args: [0], msg: 'Price cannot be negative' } },
  },
  coverImage: { type: DataTypes.STRING, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true },
  featured: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: { min: { args: [0], msg: 'Stock cannot be negative' }, isInt: true },
  },
}, { tableName: 'books', timestamps: false });

module.exports = Book;
