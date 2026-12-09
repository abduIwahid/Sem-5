// JWT verification middleware (same pattern as Lab 12).
// Task 1: tokens now expire after 2 minutes, so an expired token lands in the
// catch branch and is rejected with 401 — the client must log in again.
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'lab15-dev-secret';

function requireAuth(req, res, next) {
  const header = req.headers.authorization; // 'Bearer <token>'
  if (!header) return res.status(401).json({ success: false, error: 'No token provided' });
  try {
    req.user = jwt.verify(header.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
}

module.exports = { requireAuth, JWT_SECRET };
