// Online Bookstore Management System — Express server.
// Q1 routes, Q2 session, Q4 REST API, Q7 security middleware.
require('dotenv').config();
const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const cors = require('cors');
const { Op } = require('sequelize');
const { sequelize, Book } = require('./models');
const logger = require('./middleware/logger');
const { isAuthenticated, isAdmin } = require('./middleware/auth');
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { createOrder, ordersByCustomer } = require('./controllers/orderController');
const seed = require('./seed');
const ensureSchema = require('./config/ensureSchema');

const app = express();
const PORT = process.env.PORT || 5000;

// Q7: Helmet secure headers + CORS only for the React frontend.
app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(logger); // Q1(6): log HTTP method and requested URL
app.use(session({
  secret: process.env.SESSION_SECRET || 'lab-terminal-secret-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 2 },
}));

// ---------- Q1: Express routes ----------
// GET / welcome message
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Online Bookstore Management System',
  });
});

// GET /books all books in JSON
app.get('/books', async (req, res) => {
  try {
    const books = await Book.findAll({ order: [['id', 'ASC']] });
    res.status(200).json({ success: true, message: 'Books retrieved successfully', data: books });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /search?category=Programming
app.get('/search', async (req, res) => {
  try {
    const category = req.query.category;
    if (!category) {
      return res.status(400).json({ success: false, message: 'category query parameter is required' });
    }
    const books = await Book.findAll({ where: { category } });
    res.status(200).json({ success: true, message: 'Search results', data: books });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /books/:id specific book
app.get('/books/:id', async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, message: 'Book retrieved successfully', data: book });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /orders receives customerId, bookId and quantity
app.post('/orders', async (req, res) => {
  try {
    const { customerId, bookId, quantity } = req.body;
    const order = await createOrder(customerId, bookId, quantity);
    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
});

// ---------- Q2/Q3/Q4 API routes ----------
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/books/:id/reviews', reviewRoutes);
app.use('/api/admin', adminRoutes);
app.get('/api/customers/:id/orders', isAuthenticated, isAdmin, ordersByCustomer);

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

async function start() {
  await sequelize.authenticate();
  await ensureSchema();
  await seed(); // inserts admin, 3 customers and 6 books if missing
  app.listen(PORT, () => {
    console.log(`Bookstore backend running on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  start().catch((err) => {
    console.error('Failed to start. Is PostgreSQL running and database lab_terminal created?');
    console.error(err.message);
    process.exit(1);
  });
}

module.exports = app;
