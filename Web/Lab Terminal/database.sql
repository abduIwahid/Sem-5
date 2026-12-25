-- Online Bookstore Management System — PostgreSQL database
-- Run in pgAdmin 4: first create database lab_terminal, then open
-- Query Tool on lab_terminal and run this whole file.
-- (The backend also creates tables with Sequelize sync and seeds
-- data automatically, so this file is for manual checking/viva.)

CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL DEFAULT 'customer'
);

CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  price DOUBLE PRECISION NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  "customerId" INTEGER NOT NULL REFERENCES customers(id),
  "orderDate" TIMESTAMP NOT NULL DEFAULT NOW(),
  "totalAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
  status VARCHAR(255) NOT NULL DEFAULT 'Pending'
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  "orderId" INTEGER NOT NULL REFERENCES orders(id),
  "bookId" INTEGER NOT NULL REFERENCES books(id),
  quantity INTEGER NOT NULL CHECK (quantity >= 1),
  price DOUBLE PRECISION NOT NULL
);

INSERT INTO books (title, author, category, price, stock) VALUES
  ('JavaScript: The Good Parts', 'Douglas Crockford', 'Programming', 1200, 15),
  ('Clean Code', 'Robert C. Martin', 'Programming', 2500, 10),
  ('Database System Concepts', 'Abraham Silberschatz', 'Database', 3000, 8),
  ('Introduction to Algorithms', 'Thomas H. Cormen', 'Computer Science', 4500, 6),
  ('The Pragmatic Programmer', 'David Thomas', 'Programming', 2800, 12),
  ('Atomic Habits', 'James Clear', 'Self Help', 1500, 20)
ON CONFLICT DO NOTHING;

-- Useful viva check queries:
-- SELECT * FROM customers;
-- SELECT * FROM books;
-- SELECT * FROM orders;
-- SELECT o.id, c.name, b.title, oi.quantity, o."totalAmount", o.status
-- FROM orders o
-- JOIN customers c ON c.id = o."customerId"
-- JOIN order_items oi ON oi."orderId" = o.id
-- JOIN books b ON b.id = oi."bookId";
