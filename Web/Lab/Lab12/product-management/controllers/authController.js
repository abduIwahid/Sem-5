import pool from '../db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (typeof username !== 'string' || typeof password !== 'string' ||
        !username.trim() || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Username is required and password must be at least 8 characters'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (username, password)
       VALUES ($1, $2) RETURNING id, username, created_at`,
      [username.trim(), hashedPassword]
    );
    return res.status(201).json({
      success: true, message: 'User registered successfully',
      user: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    if (error.code === '23505') {
      return res.status(409).json({success:false,message:'Username already exists'});
    }
    return res.status(500).json({success:false,message:'Registration failed'});
  }
};

export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (typeof username !== 'string' || typeof password !== 'string' ||
        !username.trim() || !password) {
      return res.status(400).json({success:false,message:'Username and password are required'});
    }

    const result = await pool.query(
      'SELECT id, username, password FROM users WHERE username = $1',
      [username.trim()]
    );
    const user = result.rows[0];
    const valid = user && await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({success:false,message:'Invalid username or password'});
    }

    const token = jwt.sign(
      {id:user.id,username:user.username},
      process.env.JWT_SECRET,
      {expiresIn:'2m'}
    );
    return res.status(200).json({
      success:true,message:'Login successful',token,
      user:{id:user.id,username:user.username}
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({success:false,message:'Login failed'});
  }
};
