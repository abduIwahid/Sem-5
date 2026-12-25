// Q4: Separate controller for book operations.
// Sequelize query methods build parameterized queries, which
// prevents SQL injection (Q7). Input is validated before use,
// and JSON output is escaped by React on the frontend, which
// together help prevent XSS (see README).
const { Op } = require('sequelize');
const { sequelize, Book } = require('../models');
const likeOp = sequelize.getDialect() === 'postgres' ? Op.iLike : Op.like;

function validateBook(body) {
  const { title, author, category, price, stock } = body;
  if (!title || !author || !category) return 'Title, author and category are required';
  if (price === undefined || Number(price) < 0) return 'Price must be 0 or more';
  if (stock !== undefined && (!Number.isInteger(Number(stock)) || Number(stock) < 0)) {
    return 'Stock must be a whole number, 0 or more';
  }
  return null;
}

// GET /api/books?search=&category=&page=&limit=
async function getBooks(req, res) {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit) || 10, 1);
    const where = {};
    if (req.query.search) where.title = { [likeOp]: `%${req.query.search}%` };
    if (req.query.category) where.category = req.query.category;
    if (req.query.featured === 'true') where.featured = true;
    const sortMap = {
      newest: [['id', 'DESC']],
      oldest: [['id', 'ASC']],
      'price-low': [['price', 'ASC']],
      'price-high': [['price', 'DESC']],
      title: [['title', 'ASC']],
    };
    const order = sortMap[req.query.sort] || [['id', 'ASC']];

    const { count, rows } = await Book.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order,
    });
    res.status(200).json({
      success: true,
      message: 'Books retrieved successfully',
      data: rows,
      pagination: { page, limit, total: count, totalPages: Math.ceil(count / limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET /api/books/:id
async function getBookById(req, res) {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, message: 'Book retrieved successfully', data: book });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// POST /api/books (admin only)
async function createBook(req, res) {
  try {
    const error = validateBook(req.body);
    if (error) return res.status(400).json({ success: false, message: error });
    const { title, author, category, price, stock, coverImage, description, featured } = req.body;
    const book = await Book.create({
      title: String(title).trim(),
      author: String(author).trim(),
      category: String(category).trim(),
      price: Number(price),
      stock: Number(stock) || 0,
      coverImage: coverImage ? String(coverImage).trim() : null,
      description: description ? String(description).trim() : null,
      featured: Boolean(featured),
    });
    res.status(201).json({ success: true, message: 'Book added successfully', data: book });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

// PUT /api/books/:id (admin only)
async function updateBook(req, res) {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    const merged = { ...book.toJSON(), ...req.body };
    const error = validateBook(merged);
    if (error) return res.status(400).json({ success: false, message: error });
    await book.update({
      title: String(merged.title).trim(),
      author: String(merged.author).trim(),
      category: String(merged.category).trim(),
      price: Number(merged.price),
      stock: Number(merged.stock) || 0,
      coverImage: merged.coverImage ? String(merged.coverImage).trim() : null,
      description: merged.description ? String(merged.description).trim() : null,
      featured: Boolean(merged.featured),
    });
    res.status(200).json({ success: true, message: 'Book updated successfully', data: book });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

// DELETE /api/books/:id (admin only)
async function deleteBook(req, res) {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    await book.destroy();
    res.status(200).json({ success: true, message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = { getBooks, getBookById, createBook, updateBook, deleteBook };
