// JWT verification middleware (Useful Concepts, Lab 12) + role guard (Task 2).
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'lab12-dev-secret';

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

// Task 2: only role 'admin' may proceed; authenticated 'staff' gets 403.
function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ success: false, error: 'Forbidden: admin role required' });
  }
  next();
}

module.exports = { requireAuth, requireAdmin, JWT_SECRET };
