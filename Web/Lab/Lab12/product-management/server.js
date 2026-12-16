import express from 'express';
import 'dotenv/config';
import pool from './db.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health/db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      message: 'Database connected successfully',
      time: result.rows[0].now
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Database connection failed'
    });
  }
});

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    const { search = '', category = '' } = req.query;
    const result = await pool.query(
      `SELECT * FROM products
       WHERE ($1 = '' OR name ILIKE '%' || $1 || '%' OR sku ILIKE '%' || $1 || '%')
         AND ($2 = '' OR category = $2)
       ORDER BY id`,
      [search, category]
    );
    res.status(200).json({
      message: 'Products retrieved successfully',
      products: result.rows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error retrieving products'
    });
  }
});

// GET one product by id
app.get('/api/products/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }
    res.status(200).json({
      message: 'Product retrieved successfully',
      product: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error retrieving product'
    });
  }
});

// POST create a new product
app.post('/api/products', async (req, res) => {
  try {
    const { name, sku, category, price, stock, description } = req.body;
    if (!name?.trim() || !sku?.trim() || !category?.trim() || price === undefined || stock === undefined) {
      return res.status(400).json({
        message: 'name, sku, category, price and stock are required'
      });
    }
    if (Number.isNaN(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ message: 'price must be a number greater than or equal to 0' });
    }
    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
      return res.status(400).json({ message: 'stock must be a whole number greater than or equal to 0' });
    }
    const result = await pool.query(
      `INSERT INTO products (name, sku, category, price, stock, description)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, sku, category, price, stock, description || '']
    );
    res.status(201).json({
      message: 'Product created successfully',
      product: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error creating product'
    });
  }
});

// PUT update a product by id
app.put('/api/products/:id', async (req, res) => {
  try {
    const { name, sku, category, price, stock, description } = req.body;
    if (!name?.trim() || !sku?.trim() || !category?.trim() || price === undefined || stock === undefined) {
      return res.status(400).json({
        message: 'name, sku, category, price and stock are required'
      });
    }
    if (Number.isNaN(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ message: 'price must be a number greater than or equal to 0' });
    }
    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
      return res.status(400).json({ message: 'stock must be a whole number greater than or equal to 0' });
    }
    const result = await pool.query(
      `UPDATE products
       SET name = $1, sku = $2, category = $3, price = $4, stock = $5, description = $6
       WHERE id = $7
       RETURNING *`,
      [name, sku, category, price, stock, description || '', req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }
    res.status(200).json({
      message: 'Product updated successfully',
      product: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error updating product'
    });
  }
});

// DELETE a product by id
app.delete('/api/products/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM products WHERE id = $1 RETURNING *',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }
    res.status(200).json({
      message: 'Product deleted successfully',
      product: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error deleting product'
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
