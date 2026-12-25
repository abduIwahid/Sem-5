const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Q3: Customer model (id, name, email unique, password, role)
const Customer = sequelize.define('Customer', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: { msg: 'A valid email is required' } },
  },
  // Stores the bcrypt hash only, never the plain password (Q7).
  password: { type: DataTypes.STRING, allowNull: false },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'customer',
    validate: { isIn: [['customer', 'admin']] },
  },
}, { tableName: 'customers', timestamps: false });

module.exports = Customer;
