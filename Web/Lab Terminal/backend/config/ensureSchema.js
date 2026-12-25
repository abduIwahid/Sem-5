// Creates tables and adds new book columns to databases that
// were created before cover images existed (safe, no data loss).
const { DataTypes } = require('sequelize');
const sequelize = require('./database');

async function ensureSchema() {
  await sequelize.sync();
  const qi = sequelize.getQueryInterface();
  const books = await qi.describeTable('books').catch(() => ({}));
  if (!books.coverImage) await qi.addColumn('books', 'coverImage', { type: DataTypes.STRING });
  if (!books.description) await qi.addColumn('books', 'description', { type: DataTypes.TEXT });
  if (!books.featured) {
    await qi.addColumn('books', 'featured', {
      type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false,
    });
  }
}

module.exports = ensureSchema;
