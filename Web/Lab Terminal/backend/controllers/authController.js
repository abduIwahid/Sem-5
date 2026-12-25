// Q2 + Q7: Authentication with PostgreSQL, express-session and
// bcryptjs. Passwords are hashed before storing and verified
// with bcrypt.compare() at login.
const bcrypt = require('bcryptjs');
const { Customer, Order, Review } = require('../models');

function publicUser(customer) {
  return { id: customer.id, name: customer.name, email: customer.email, role: customer.role };
}

// POST /api/auth/register
async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }
    const existing = await Customer.findOne({ where: { email } });
    if (existing) return res.status(400).json({ success: false, message: 'Email already registered' });

    const hashed = await bcrypt.hash(String(password), 10);
    const customer = await Customer.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      password: hashed,
      role: 'customer',
    });
    req.session.user = publicUser(customer);
    res.status(201).json({ success: true, message: 'Registered successfully', data: publicUser(customer) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

// POST /api/auth/login (rate limited in routes/authRoutes.js)
async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    const customer = await Customer.findOne({
      where: { email: String(email).trim().toLowerCase() },
    });
    if (!customer) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
    const match = await bcrypt.compare(String(password), customer.password);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
    // Q2: Create an Express session after successful login.
    req.session.user = publicUser(customer);
    res.status(200).json({ success: true, message: 'Login successful', data: publicUser(customer) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// POST /api/auth/logout — destroys the session (Q2)
function logout(req, res) {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.status(200).json({ success: true, message: 'Logged out successfully' });
  });
}

// GET /api/auth/me — current logged in user
function me(req, res) {
  if (req.session && req.session.user) {
    return res.status(200).json({ success: true, message: 'Logged in', data: req.session.user });
  }
  return res.status(401).json({ success: false, message: 'Not logged in' });
}

// GET /api/auth/profile — own info + order/review counts
async function profile(req, res) {
  try {
    const customer = await Customer.findByPk(req.session.user.id, {
      attributes: ['id', 'name', 'email', 'role'],
    });
    if (!customer) return res.status(404).json({ success: false, message: 'User not found' });
    const [orderCount, reviewCount] = await Promise.all([
      Order.count({ where: { customerId: customer.id } }),
      Review.count({ where: { customerId: customer.id } }),
    ]);
    res.status(200).json({
      success: true, message: 'Profile retrieved successfully',
      data: { ...customer.toJSON(), orderCount, reviewCount },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// PUT /api/auth/profile — edit own name
async function updateProfile(req, res) {
  try {
    const name = String(req.body.name || '').trim();
    if (!name) return res.status(400).json({ success: false, message: 'Name is required' });
    const customer = await Customer.findByPk(req.session.user.id);
    if (!customer) return res.status(404).json({ success: false, message: 'User not found' });
    await customer.update({ name });
    req.session.user = publicUser(customer);
    res.status(200).json({ success: true, message: 'Profile updated successfully', data: publicUser(customer) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = { register, login, logout, me, profile, updateProfile };
