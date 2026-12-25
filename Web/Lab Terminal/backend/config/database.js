// Q3: Connect Express application to PostgreSQL using Sequelize.
// Default connection is the local pgAdmin 4 database. If your
// PostgreSQL user has a password, set DATABASE_URL in .env like:
// postgresql://postgres:YOUR_PASSWORD@localhost:5432/lab_terminal
require('dotenv').config();
const { Sequelize } = require('sequelize');

const DATABASE_URL =
  process.env.DATABASE_URL ||
  'postgresql://postgres@localhost:5432/lab_terminal?connect_timeout=10';

const sequelize = DATABASE_URL.startsWith('sqlite')
  ? new Sequelize(DATABASE_URL, { logging: false })
  : new Sequelize(DATABASE_URL, { dialect: 'postgres', logging: false });

module.exports = sequelize;
