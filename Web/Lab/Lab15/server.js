// Lab 15: Web Application Security — secured version of the Lab 12 API.
// Security baseline (Useful Concepts): helmet headers, explicit CORS
// allow-list, mongo-sanitize operator stripping, bcrypt password storage,
// rate-limited login, short-lived JWTs.
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
const store = require('./data/store');
const { requireAuth } = require('./middleware/requireAuth');

const app = express();

// Activity 2: security headers on every response.
app.use(helmet());

// Activity 2: CORS with an explicit allow-list (NOT cors() allow-all).
// Requests with no Origin header (curl, Postman) are allowed; a browser
// request from any other origin gets no Access-Control-Allow-Origin back.
app.use(cors({ origin: ['http://localhost:5173'], methods: ['GET', 'POST', 'PUT', 'DELETE'] }));

app.use(express.json());

// TEACHING DEMO ONLY: the vulnerable login-unsafe route is mounted BEFORE
// the sanitizer so the NoSQL injection can be demonstrated (Activity 3).
app.use('/api/auth', require('./routes/loginUnsafe'));

// Defence in depth against NoSQL injection: strips keys starting with '$'
// or containing '.' from body/query/params. (The primary fix is the type
// validation in routes/auth.js — see /api/auth/login-safe.)
app.use(mongoSanitize());

app.get('/health', (req, res) => res.json({ success: true, data: { status: 'ok' } }));

app.use('/api/auth', require('./routes/auth'));
app.use('/', require('./routes/demo').router);

// Protected route used to demonstrate Task 1 (token expiry + re-login).
app.get('/api/protected', requireAuth, (req, res) => {
  res.json({ success: true, data: { message: `Hello ${req.user.username}`, user: req.user } });
});

// TEACHING DEMO ONLY: exposes the stored password value for the seeded /
// registered users so the lab can prove it is a bcrypt hash, not plaintext
// (Activity 1 expected output). A real application must NEVER expose this.
app.get('/api/demo/stored-password/:username', (req, res) => {
  const user = store.users.find((u) => u.username === req.params.username);
  if (!user) return res.status(404).json({ success: false, error: 'User not found' });
  res.json({ success: true, data: { username: user.username, storedPassword: user.password } });
});

// 404 + central error handling (carried over from Lab 12).
app.use((req, res) => res.status(404).json({ success: false, error: 'Route not found' }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

const PORT = process.env.PORT || 3015;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Lab 15 secure API listening on http://localhost:${PORT}`));
}

module.exports = app;
