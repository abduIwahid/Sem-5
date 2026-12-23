import pool from '../db.js';

// Intentionally vulnerable local demonstration only.
export const unsafeSearch = async (req, res) => {
  try {
    const username = req.query.username;
    const query =
      `SELECT id, username FROM users WHERE username = '${username}'`;
    const result = await pool.query(query);
    return res.json({success:true,users:result.rows});
  } catch (error) {
    console.error(error);
    return res.status(500).json({success:false,message:'Query failed'});
  }
};

// Safe version: parameterized query.
export const safeSearch = async (req, res) => {
  try {
    const username = req.query.username;
    if (typeof username !== 'string') {
      return res.status(400).json({success:false,message:'Invalid username'});
    }
    const result = await pool.query(
      'SELECT id, username FROM users WHERE username = $1',
      [username]
    );
    return res.json({success:true,users:result.rows});
  } catch (error) {
    console.error(error);
    return res.status(500).json({success:false,message:'Query failed'});
  }
};
