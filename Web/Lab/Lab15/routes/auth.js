// Auth routes — Activity 1 (bcrypt), Activity 2 (login rate limiting),
// Activity 3 (NoSQL injection demo + fix), Task 1 (2-minute token expiry).
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const store = require('../data/store');
const { JWT_SECRET } = require('../middleware/requireAuth');

const router = express.Router();

// Activity 2: rate limiting on the login route specifically.
// 5 attempts per 10 minutes per IP; the 6th receives HTTP 429.
const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) =>
    res.status(429).json({ success: false, error: 'Too many login attempts, try again later.' }),
});

// Activity 1: register — hash the password BEFORE saving it.
router.post('/register', async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password || typeof password !== 'string' || password.length < 8) {
    return res
      .status(400)
      .json({ success: false, error: 'Username and an 8+ character password are required' });
  }
  if (store.users.some((u) => u.username === username)) {
    return res.status(400).json({ success: false, error: 'Username already exists' });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: store.allocUserId(), username, password: hashed, role: 'staff' };
  store.users.push(user);
  res.status(201).json({ success: true, data: { id: user.id, username: user.username } });
});

// Shared login logic: look the user up by username ONLY, then bcrypt.compare.
// (Looking up by { username, password } is what made the unsafe demo possible.)
async function attemptLogin(username, password) {
  const user = store.users.find((u) => u.username === username);
  const valid = user && (await bcrypt.compare(password, user.password));
  return valid ? user : null;
}

// Task 1: login issues a SHORT-LIVED token — expiresIn reduced from Lab 12's
// '1h' to '2m'. After 2 minutes requireAuth rejects it with 401 and the user
// re-logs in here to receive a fresh, working token (the re-login flow).
router.post('/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ success: false, error: 'Invalid input' });
  }
  const user = await attemptLogin(username, password);
  if (!user) return res.status(401).json({ success: false, error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, {
    expiresIn: '2m',
  });
  res.json({ success: true, data: { token, expiresIn: '2m' } });
});

// The VULNERABLE counterpart (POST /api/auth/login-unsafe) lives in
// routes/loginUnsafe.js — server.js mounts it before the sanitizer so the
// injection can actually be demonstrated.

// FIXED login (Activity 3): validate types first; an object password is
// rejected with 400 before any lookup, and passwords are only ever checked
// with bcrypt.compare — never with query operators.
router.post('/login-safe', async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ success: false, error: 'Invalid input' });
  }
  const user = await attemptLogin(username, password);
  res.json({ success: !!user });
});

module.exports = router;
