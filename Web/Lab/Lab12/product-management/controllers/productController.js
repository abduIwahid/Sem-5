import pool from '../db.js';

// GET all products (supports ?search= and ?category= filters for the frontend)
export const getAllProducts = async (req, res) => {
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
// Manual body: { name, price, category, stock }
// Frontend also sends sku/description; sku is auto-generated when omitted.
export const createProduct = async (req, res) => {
  try {
    const { name, price, category, stock, description } = req.body;
    const sku = req.body.sku?.trim() || `PRD-${Date.now().toString().slice(-6)}`;

    const result = await pool.query(
      `INSERT INTO products (name, sku, category, price, stock, description)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, sku, category, price, stock, description || '']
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
    const { name, price, category, stock, description } = req.body;
    const sku = req.body.sku?.trim() || null;

    const result = await pool.query(
      `UPDATE products
       SET name = $1,
           sku = COALESCE($2, sku),
           category = $3,
           price = $4,
           stock = $5,
           description = COALESCE($6, description)
       WHERE id = $7
       RETURNING *`,
      [name, sku, category, price, stock, description ?? null, id]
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
