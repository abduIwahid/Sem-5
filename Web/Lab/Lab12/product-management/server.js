import express from 'express';
import 'dotenv/config';
import pool from './db.js';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';
import productRoutes from './routes/productRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api', (req, res) => {
  res.json({
    message: 'Lab 12 REST API is running!'
  });
});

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

// --- JWT auth ---
// Login with ADMIN_USERNAME / ADMIN_PASSWORD from .env (defaults: admin / admin123)
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const adminUser = process.env.ADMIN_USERNAME || 'admin';
  const adminPass = process.env.ADMIN_PASSWORD || 'admin123';

  if (username !== adminUser || password !== adminPass) {
    return res.status(401).json({ message: 'Invalid username@ or password' });
  }

  const token = jwt.sign(
    { username },
    process.env.JWT_SECRET || 'dev_secret_change_me',
    { expiresIn: '1h' }
  );

  res.json({ message: 'Login successful', token });
});

// Product CRUD routes (routes/productRoutes.js)
app.use('/api/products', productRoutes);

// Catch-all 404 for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
