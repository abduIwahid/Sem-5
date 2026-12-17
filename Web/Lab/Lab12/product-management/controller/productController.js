import pool from '../db.js';

// GET all products
export const getAllProducts = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM products ORDER BY id'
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
};

// GET product by ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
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
};

// POST new product
export const createProduct = async (req, res) => {
  try {
    const { name, price, category, stock } = req.body;

    const result = await pool.query(
      `INSERT INTO products (name, price, category, stock)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, price, category, stock]
    );

    res.status(201).json({
      message: 'Product added successfully',
      product: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error adding product'
    });
  }
};

// PUT update product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category, stock } = req.body;

    const result = await pool.query(
      `UPDATE products
       SET name = $1, price = $2, category = $3, stock = $4
       WHERE id = $5
       RETURNING *`,
      [name, price, category, stock, id]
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
};

// DELETE product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM products WHERE id = $1 RETURNING *',
      [id]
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
};