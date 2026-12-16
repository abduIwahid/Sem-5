import express from 'express';
import 'dotenv/config';
import pool from './db.js';
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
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
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
 console.log(`Server running on port ${PORT}`);
});