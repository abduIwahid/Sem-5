const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Q3: Order model (customerId is the foreign key)
const Order = sequelize.define('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  customerId: { type: DataTypes.INTEGER, allowNull: false },
  orderDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  totalAmount: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Pending',
    validate: { isIn: [['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Completed', 'Cancelled']] },
  },
}, { tableName: 'orders', timestamps: false });

module.exports = Order;
