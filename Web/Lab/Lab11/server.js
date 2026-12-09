// Lab 11: Database Connectivity through ORM/ODM (Mongoose / MongoDB)
// Express app wired to MongoDB exactly as in the manual's Activities 1-2.
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Lab 11 - Product catalogue API (Express + Mongoose)' });
});

app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lab11db';

// Only connect and listen when run directly (verify.js imports the app
// and manages its own in-memory database connection).
if (require.main === module) {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log('MongoDB connected');
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => console.error('Connection error:', err.message));
}

module.exports = app;
