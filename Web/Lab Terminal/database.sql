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
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  "coverImage" VARCHAR(255),
  description TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE
);
-- For databases created before cover images existed:
ALTER TABLE books ADD COLUMN IF NOT EXISTS "coverImage" VARCHAR(255);
ALTER TABLE books ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE books ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT FALSE;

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

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  "customerId" INTEGER NOT NULL REFERENCES customers(id),
  "bookId" INTEGER NOT NULL REFERENCES books(id),
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Books with real cover images (Open Library ISBN covers).
INSERT INTO books (title, author, category, price, stock, "coverImage", description, featured)
SELECT v.title, v.author, v.category, v.price, v.stock, v.cover, v.descr, v.featured
FROM (VALUES
  ('Game of Thrones', 'George R. R. Martin', 'Fantasy', 3500, 12, 'https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg', 'Kings, queens, knights and dragons fight for the Iron Throne of Westeros.', TRUE),
  ('Harry Potter and the Philosopher''s Stone', 'J. K. Rowling', 'Fantasy', 2500, 20, 'https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg', 'A young boy discovers he is a wizard and starts his first year at Hogwarts.', TRUE),
  ('The Lord of the Rings', 'J. R. R. Tolkien', 'Fantasy', 4000, 8, 'https://covers.openlibrary.org/b/isbn/9780544003415-L.jpg', 'Frodo and the Fellowship journey to destroy the One Ring.', TRUE),
  ('The Hobbit', 'J. R. R. Tolkien', 'Fantasy', 2200, 15, 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg', 'Bilbo Baggins joins dwarves and Gandalf on a quest for treasure.', FALSE),
  ('Atomic Habits', 'James Clear', 'Self Help', 1800, 25, 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg', 'Tiny changes, remarkable results: build good habits and break bad ones.', TRUE),
  ('JavaScript: The Good Parts', 'Douglas Crockford', 'Programming', 1200, 15, 'https://covers.openlibrary.org/b/isbn/9780596517748-L.jpg', 'The elegant, useful core of JavaScript explained clearly.', FALSE),
  ('Clean Code', 'Robert C. Martin', 'Programming', 2500, 10, 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg', 'A handbook of agile software craftsmanship and readable code.', TRUE),
  ('Database System Concepts', 'Abraham Silberschatz', 'Database', 3000, 8, 'https://covers.openlibrary.org/b/isbn/9780073523323-L.jpg', 'Relational databases, SQL, transactions and database design.', FALSE),
  ('Introduction to Algorithms', 'Thomas H. Cormen', 'Computer Science', 4500, 6, 'https://covers.openlibrary.org/b/isbn/9780262033848-L.jpg', 'The classic reference for algorithms and data structures.', FALSE),
  ('The Pragmatic Programmer', 'David Thomas', 'Programming', 2800, 12, 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg', 'Practical advice for programmers, from journeyman to master.', FALSE),
  ('Dune', 'Frank Herbert', 'Fantasy', 3200, 9, 'https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg', 'Paul Atreides journeys to the desert planet Arrakis, source of spice.', FALSE)
) AS v(title, author, category, price, stock, cover, descr, featured)
WHERE NOT EXISTS (SELECT 1 FROM books b WHERE b.title = v.title);

-- Correct covers on rows that already existed (added manually earlier):
UPDATE books b
SET "coverImage" = v.cover, description = v.descr, featured = v.featured
FROM (VALUES
  ('Game of Thrones', 'https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg', 'Kings, queens, knights and dragons fight for the Iron Throne of Westeros.', TRUE),
  ('Harry Potter and the Philosopher''s Stone', 'https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg', 'A young boy discovers he is a wizard and starts his first year at Hogwarts.', TRUE),
  ('The Lord of the Rings', 'https://covers.openlibrary.org/b/isbn/9780544003415-L.jpg', 'Frodo and the Fellowship journey to destroy the One Ring.', TRUE),
  ('The Hobbit', 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg', 'Bilbo Baggins joins dwarves and Gandalf on a quest for treasure.', FALSE),
  ('Atomic Habits', 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg', 'Tiny changes, remarkable results: build good habits and break bad ones.', TRUE),
  ('JavaScript: The Good Parts', 'https://covers.openlibrary.org/b/isbn/9780596517748-L.jpg', 'The elegant, useful core of JavaScript explained clearly.', FALSE),
  ('Clean Code', 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg', 'A handbook of agile software craftsmanship and readable code.', TRUE),
  ('Database System Concepts', 'https://covers.openlibrary.org/b/isbn/9780073523323-L.jpg', 'Relational databases, SQL, transactions and database design.', FALSE),
  ('Introduction to Algorithms', 'https://covers.openlibrary.org/b/isbn/9780262033848-L.jpg', 'The classic reference for algorithms and data structures.', FALSE),
  ('The Pragmatic Programmer', 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg', 'Practical advice for programmers, from journeyman to master.', FALSE),
  ('Dune', 'https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg', 'Paul Atreides journeys to the desert planet Arrakis, source of spice.', FALSE)
) AS v(title, cover, descr, featured)
WHERE b.title = v.title;

-- Note: customers (with bcrypt-hashed passwords), sample orders,
-- order_items and reviews are inserted by the backend seed on
-- start (backend/seed.js), so every table has records.

-- Useful viva check queries:
-- SELECT * FROM customers;
-- SELECT * FROM books;
-- SELECT * FROM orders;
-- SELECT * FROM order_items;
-- SELECT * FROM reviews;
-- SELECT o.id, c.name, b.title, oi.quantity, o."totalAmount", o.status
-- FROM orders o
-- JOIN customers c ON c.id = o."customerId"
-- JOIN order_items oi ON oi."orderId" = o.id
-- JOIN books b ON b.id = oi."bookId";
-- SELECT b.title, AVG(r.rating) AS average_rating, COUNT(r.id) AS reviews
-- FROM books b LEFT JOIN reviews r ON r."bookId" = b.id
-- GROUP BY b.title ORDER BY average_rating DESC;
