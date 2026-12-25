const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Q3: OrderItem model (orderId and bookId are foreign keys)
const OrderItem = sequelize.define('OrderItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  orderId: { type: DataTypes.INTEGER, allowNull: false },
  bookId: { type: DataTypes.INTEGER, allowNull: false },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: { args: [1], msg: 'Quantity must be at least 1' }, isInt: true },
  },
  price: { type: DataTypes.FLOAT, allowNull: false },
}, { tableName: 'order_items', timestamps: false });

module.exports = OrderItem;
