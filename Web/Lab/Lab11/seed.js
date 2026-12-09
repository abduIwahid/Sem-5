// Lab Task 3: standalone seed script.
// Run with: node seed.js   (or: npm run seed)
// Connects to the database, deletes all existing Product documents,
// inserts the sample products below, prints a summary count, and
// closes the connection.
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lab11db';

const sampleProducts = [
  { name: 'Wireless Mouse', price: 2499, category: 'Electronics', stock: 40 },
  { name: 'Mechanical Keyboard', price: 7499, category: 'Electronics', stock: 25 },
  { name: 'USB-C Hub', price: 3999, category: 'Electronics', stock: 60 },
  { name: 'Laptop Stand', price: 2999, category: 'Accessories', stock: 35 },
  { name: 'Notebook A5', price: 350, category: 'Stationery', stock: 200 },
  { name: 'Gel Pen Pack (10)', price: 500, category: 'Stationery', stock: 150 },
  { name: 'Water Bottle 1L', price: 899, category: 'Accessories', stock: 80 },
  { name: 'Backpack', price: 5499, category: 'Accessories', stock: 20 },
  { name: 'Bluetooth Speaker', price: 5999, category: 'Electronics', stock: 15 },
  { name: 'Desk Lamp', price: 2199, category: 'Home', stock: 45 }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');

    const deleted = await Product.deleteMany({});
    console.log(`Deleted ${deleted.deletedCount} existing product(s)`);

    const inserted = await Product.insertMany(sampleProducts);
    const total = await Product.countDocuments();
    console.log(`Inserted ${inserted.length} sample products`);
    console.log(`Summary: Product collection now contains ${total} document(s)`);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
  }
}

seed();
