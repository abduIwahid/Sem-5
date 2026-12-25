// Q3(4): Insert at least 3 customers and 5 books.
// Run with: npm run seed   (server also seeds automatically if empty)
const bcrypt = require('bcryptjs');
const { sequelize, Customer, Book } = require('./models');

const customers = [
  { name: 'Admin', email: 'admin@bookstore.com', password: 'admin123', role: 'admin' },
  { name: 'Ali Khan', email: 'ali@example.com', password: 'customer123', role: 'customer' },
  { name: 'Sara Ahmed', email: 'sara@example.com', password: 'customer123', role: 'customer' },
  { name: 'Ahmed Raza', email: 'ahmed@example.com', password: 'customer123', role: 'customer' },
];

const books = [
  { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', category: 'Programming', price: 1200, stock: 15 },
  { title: 'Clean Code', author: 'Robert C. Martin', category: 'Programming', price: 2500, stock: 10 },
  { title: 'Database System Concepts', author: 'Abraham Silberschatz', category: 'Database', price: 3000, stock: 8 },
  { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', category: 'Computer Science', price: 4500, stock: 6 },
  { title: 'The Pragmatic Programmer', author: 'David Thomas', category: 'Programming', price: 2800, stock: 12 },
  { title: 'Atomic Habits', author: 'James Clear', category: 'Self Help', price: 1500, stock: 20 },
];

async function seed() {
  await sequelize.sync();
  for (const c of customers) {
    // Q7: passwords are hashed with bcryptjs before storing.
    const hashed = await bcrypt.hash(c.password, 10);
    await Customer.findOrCreate({
      where: { email: c.email },
      defaults: { name: c.name, email: c.email, password: hashed, role: c.role },
    });
  }
  for (const b of books) {
    await Book.findOrCreate({ where: { title: b.title }, defaults: b });
  }
  console.log('Seed complete: 1 admin + 3 customers, 6 books');
}

if (require.main === module) {
  seed()
    .then(() => sequelize.close())
    .catch((err) => { console.error(err); process.exit(1); });
}

module.exports = seed;
