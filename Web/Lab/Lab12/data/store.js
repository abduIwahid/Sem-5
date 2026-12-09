// In-memory data store (stands in for the Lab 11 Mongoose models so the lab
// runs anywhere without a MongoDB server). Same shapes as the manual's models.
const bcrypt = require('bcryptjs');

let nextProductId = 13;
let nextUserId = 3;

const products = [
  { id: 1, name: 'Wireless Mouse', category: 'Electronics', price: 2499, stock: 40 },
  { id: 2, name: 'Mechanical Keyboard', category: 'Electronics', price: 7499, stock: 25 },
  { id: 3, name: 'USB-C Hub', category: 'Electronics', price: 3999, stock: 60 },
  { id: 4, name: 'Noise-Cancelling Headphones', category: 'Electronics', price: 12999, stock: 15 },
  { id: 5, name: 'Cotton T-Shirt', category: 'Clothing', price: 1499, stock: 120 },
  { id: 6, name: 'Denim Jacket', category: 'Clothing', price: 4999, stock: 30 },
  { id: 7, name: 'Running Shoes', category: 'Clothing', price: 8999, stock: 45 },
  { id: 8, name: 'JavaScript: The Good Parts', category: 'Books', price: 1999, stock: 20 },
  { id: 9, name: 'Clean Code', category: 'Books', price: 2999, stock: 18 },
  { id: 10, name: 'Design Patterns', category: 'Books', price: 3499, stock: 12 },
  { id: 11, name: 'Water Bottle 1L', category: 'Accessories', price: 999, stock: 200 },
  { id: 12, name: 'Laptop Backpack', category: 'Accessories', price: 5999, stock: 35 },
];

// Passwords are stored ONLY as bcrypt hashes, exactly as in Activity 3.
// Demo credentials (documented in README): admin/admin123, staff/staff123
const users = [
  { id: 1, username: 'admin', password: bcrypt.hashSync('admin123', 10), role: 'admin' },
  { id: 2, username: 'staff', password: bcrypt.hashSync('staff123', 10), role: 'staff' },
];

module.exports = {
  products,
  users,
  allocProductId: () => nextProductId++,
  allocUserId: () => nextUserId++,
};
