// TEACHING DEMO ONLY — VULNERABLE NoSQL injection route (Activity 3).
//
// This simulates the manual's MongoDB query
//   User.findOne({ username: req.body.username, password: req.body.password })
// against the in-memory store: if `password` is the object { "$ne": null },
// the "query" matches ANY user with that username, so the attacker is logged
// in without knowing the password.
//
// server.js mounts this router BEFORE express-mongo-sanitize on purpose:
// with the sanitizer in front, the "$ne" key would be stripped and the attack
// would fail — which is exactly the defence working. Never use this pattern
// in real code.
const express = require('express');
const store = require('../data/store');

const router = express.Router();

router.post('/login-unsafe', (req, res) => {
  const { username, password } = req.body || {};
  let user = null;
  if (password && typeof password === 'object' && '$ne' in password) {
    // Simulated operator injection: { password: { $ne: null } } is always true.
    user = store.users.find((u) => u.username === username) || null;
  } else {
    user = store.users.find((u) => u.username === username && u.password === password) || null;
  }
  res.json({ success: !!user });
});

module.exports = router;
