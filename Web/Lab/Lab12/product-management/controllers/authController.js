// Auth controller — Activity 3 (login issuing a JWT), passwords bcrypt-hashed.
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const store = require('../data/store');
const { JWT_SECRET } = require('../middleware/requireAuth');

exports.register = async (req, res) => {
  const { username, password, role } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ success: false, error: 'username and password are required' });
  }
  if (store.users.some((u) => u.username === username)) {
    return res.status(400).json({ success: false, error: 'Username already exists' });
  }
  const user = {
    id: store.allocUserId(),
    username,
    password: await bcrypt.hash(password, 10),
    role: role === 'admin' ? 'admin' : 'staff', // Task 2: role field, defaults to staff
  };
  store.users.push(user);
  res.status(201).json({ success: true, data: { id: user.id, username: user.username, role: user.role } });
};

exports.login = async (req, res) => {
  const { username, password } = req.body || {};
  const user = store.users.find((u) => u.username === username);
  if (!user || typeof password !== 'string' || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ success: false, error: 'Invalid credentials' });
  }
  // Token carries id + role so requireAdmin (Task 2) can authorise deletes.
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
  res.json({ success: true, data: { token } });
};
