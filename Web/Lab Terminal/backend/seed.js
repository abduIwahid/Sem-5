// Q3(4): Insert at least 3 customers and 5 books.
// Also seeds sample orders, order items and reviews so every
// table has records for the viva. Idempotent: safe to re-run.
const bcrypt = require('bcryptjs');
const { sequelize, Customer, Book, Order, OrderItem, Review } = require('./models');
const ensureSchema = require('./config/ensureSchema');

const customers = [
  { name: 'Admin', email: 'admin@bookstore.com', password: 'admin123', role: 'admin' },
  { name: 'Ali Khan', email: 'ali@example.com', password: 'customer123', role: 'customer' },
  { name: 'Sara Ahmed', email: 'sara@example.com', password: 'customer123', role: 'customer' },
  { name: 'Ahmed Raza', email: 'ahmed@example.com', password: 'customer123', role: 'customer' },
];

// Cover images: Open Library cover service (stable ISBN URLs).
const cover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;

const books = [
  { title: 'Game of Thrones', author: 'George R. R. Martin', category: 'Fantasy', price: 3500, stock: 12, featured: true, coverImage: cover('9780553593716'), description: 'Kings, queens, knights and dragons fight for the Iron Throne of Westeros.' },
  { title: "Harry Potter and the Philosopher's Stone", author: 'J. K. Rowling', category: 'Fantasy', price: 2500, stock: 20, featured: true, coverImage: cover('9780747532699'), description: 'A young boy discovers he is a wizard and starts his first year at Hogwarts.' },
  { title: 'The Lord of the Rings', author: 'J. R. R. Tolkien', category: 'Fantasy', price: 4000, stock: 8, featured: true, coverImage: cover('9780544003415'), description: 'Frodo and the Fellowship journey to destroy the One Ring.' },
  { title: 'The Hobbit', author: 'J. R. R. Tolkien', category: 'Fantasy', price: 2200, stock: 15, featured: false, coverImage: cover('9780547928227'), description: 'Bilbo Baggins joins dwarves and Gandalf on a quest for treasure.' },
  { title: 'Atomic Habits', author: 'James Clear', category: 'Self Help', price: 1800, stock: 25, featured: true, coverImage: cover('9780735211292'), description: 'Tiny changes, remarkable results: build good habits and break bad ones.' },
  { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', category: 'Programming', price: 1200, stock: 15, featured: false, coverImage: cover('9780596517748'), description: 'The elegant, useful core of JavaScript explained clearly.' },
  { title: 'Clean Code', author: 'Robert C. Martin', category: 'Programming', price: 2500, stock: 10, featured: true, coverImage: cover('9780132350884'), description: 'A handbook of agile software craftsmanship and readable code.' },
  { title: 'Database System Concepts', author: 'Abraham Silberschatz', category: 'Database', price: 3000, stock: 8, featured: false, coverImage: cover('9780073523323'), description: 'Relational databases, SQL, transactions and database design.' },
  { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', category: 'Computer Science', price: 4500, stock: 6, featured: false, coverImage: cover('9780262033848'), description: 'The classic reference for algorithms and data structures.' },
  { title: 'The Pragmatic Programmer', author: 'David Thomas', category: 'Programming', price: 2800, stock: 12, featured: false, coverImage: cover('9780135957059'), description: 'Practical advice for programmers, from journeyman to master.' },
  { title: 'Dune', author: 'Frank Herbert', category: 'Fantasy', price: 3200, stock: 9, featured: false, coverImage: cover('9780441172719'), description: 'Paul Atreides journeys to the desert planet Arrakis, source of spice.' },
];

async function seed() {
  await ensureSchema();
  const savedCustomers = {};
  for (const c of customers) {
    const hashed = await bcrypt.hash(c.password, 10);
    const [row] = await Customer.findOrCreate({
      where: { email: c.email },
      defaults: { name: c.name, email: c.email, password: hashed, role: c.role },
    });
    savedCustomers[c.email] = row;
  }
  const savedBooks = {};
  for (const b of books) {
    const [row] = await Book.findOrCreate({ where: { title: b.title }, defaults: b });
    // Always refresh the original cover/description for seeded titles,
    // so rows added earlier (e.g. via Thunder Client without a cover)
    // get their real cover on backend start. Price/stock are left alone.
    if (row.coverImage !== b.coverImage || row.description !== b.description || row.featured !== b.featured) {
      await row.update({ coverImage: b.coverImage, description: b.description, featured: b.featured });
    }
    savedBooks[b.title] = row;
  }
  // Sample orders spread over the last 12 days with mixed statuses,
  // so the admin Ledger dashboard graphs show real movement.
  // Idempotent: each sample is matched by customer + date + total.
  const daysAgo = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
  const sampleOrders = [
    { email: 'ali@example.com', status: 'Delivered', days: 11, items: [['JavaScript: The Good Parts', 2]] },
    { email: 'sara@example.com', status: 'Delivered', days: 10, items: [['The Hobbit', 1], ['Atomic Habits', 1]] },
    { email: 'ahmed@example.com', status: 'Delivered', days: 9, items: [['Clean Code', 1]] },
    { email: 'ali@example.com', status: 'Delivered', days: 8, items: [['Game of Thrones', 1]] },
    { email: 'sara@example.com', status: 'Delivered', days: 7, items: [["Harry Potter and the Philosopher's Stone", 2]] },
    { email: 'ahmed@example.com', status: 'Shipped', days: 6, items: [['Database System Concepts', 1], ['The Pragmatic Programmer', 1]] },
    { email: 'ali@example.com', status: 'Delivered', days: 5, items: [['The Lord of the Rings', 1]] },
    { email: 'sara@example.com', status: 'Shipped', days: 4, items: [['Dune', 1], ['Atomic Habits', 1]] },
    { email: 'ahmed@example.com', status: 'Confirmed', days: 3, items: [['Introduction to Algorithms', 1]] },
    { email: 'ali@example.com', status: 'Shipped', days: 2, items: [['Game of Thrones', 1], ['The Hobbit', 1]] },
    { email: 'sara@example.com', status: 'Confirmed', days: 1, items: [["Harry Potter and the Philosopher's Stone", 1], ['Clean Code', 1]] },
    { email: 'ahmed@example.com', status: 'Pending', days: 0, items: [['Atomic Habits', 2]] },
  ];
  for (const sample of sampleOrders) {
    const totalAmount = sample.items.reduce((sum, [title, qty]) => sum + savedBooks[title].price * qty, 0);
    const orderDate = daysAgo(sample.days);
    const existing = await Order.findOne({
      where: { customerId: savedCustomers[sample.email].id, totalAmount, status: sample.status },
    });
    const sameDay = existing && new Date(existing.orderDate).toDateString() === orderDate.toDateString();
    if (sameDay) continue;
    const order = await Order.create({
      customerId: savedCustomers[sample.email].id,
      orderDate,
      totalAmount,
      status: sample.status,
    });
    for (const [title, qty] of sample.items) {
      await OrderItem.create({ orderId: order.id, bookId: savedBooks[title].id, quantity: qty, price: savedBooks[title].price });
    }
  }
  if ((await Review.count()) === 0) {
    const sampleReviews = [
      ['ali@example.com', 'Game of Thrones', 5, 'Amazing story, could not put it down. Delivery was quick too.'],
      ['sara@example.com', "Harry Potter and the Philosopher's Stone", 5, 'Magical from the first page. A must read for everyone.'],
      ['ahmed@example.com', 'Clean Code', 4, 'Very practical book for writing readable code. Highly recommended.'],
      ['ali@example.com', 'Atomic Habits', 5, 'Small habits really do change everything. Great examples.'],
      ['sara@example.com', 'The Lord of the Rings', 5, 'An epic journey. The world building is unmatched.'],
      ['ahmed@example.com', 'The Hobbit', 4, 'A fun adventure, perfect before reading Lord of the Rings.'],
    ];
    for (const [email, title, rating, comment] of sampleReviews) {
      await Review.create({ customerId: savedCustomers[email].id, bookId: savedBooks[title].id, rating, comment });
    }
  }
  console.log('Seed complete: 1 admin + 3 customers, 11 books, sample orders, items and reviews');
}

if (require.main === module) {
  seed().then(() => sequelize.close()).catch((err) => { console.error(err); process.exit(1); });
}

module.exports = seed;
