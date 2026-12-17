CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  sku VARCHAR(50) UNIQUE NOT NULL,
  category VARCHAR(100) NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  description TEXT DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE products ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

INSERT INTO products (name, sku, category, price, stock, description) VALUES
  ('Wireless Mouse', 'PRD-001', 'Electronics', 2499, 42, '2.4GHz wireless mouse'),
  ('Mechanical Keyboard', 'PRD-002', 'Electronics', 8999, 8, 'Hot-swappable switches'),
  ('Notebook A5', 'PRD-003', 'Stationery', 450, 120, '200 ruled pages'),
  ('USB-C Cable', 'PRD-004', 'Accessories', 899, 0, '1 metre fast-charge cable'),
  ('Laptop Stand', 'PRD-005', 'Accessories', 3499, 15, 'Aluminium adjustable stand')
ON CONFLICT (sku) DO NOTHING;
