const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'lab10-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 15 } // 15 minutes
}));

// Demo users (extends Activity 2's single user with roles)
const USERS = {
  admin: { password: '1234', role: 'admin' },
  guest: { password: 'guest', role: 'guest' }
};

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const record = USERS[username];
  if (record && record.password === password) {
    // Store both the username and the role in the session
    req.session.user = { username, role: record.role };
    return res.redirect('/dashboard');
  }
  res.send('Invalid credentials. <a href="/login.html">Try again</a>');
});

// Authentication middleware (from Activity 2)
function requireLogin(req, res, next) {
  if (!req.session.user) return res.redirect('/login.html');
  next();
}

// Authorization middleware: only role 'admin' may continue
function requireAdmin(req, res, next) {
  if (!req.session.user) return res.redirect('/login.html');
  if (req.session.user.role !== 'admin') {
    return res.status(403).send('403 Forbidden: admin role required.');
  }
  next();
}

app.get('/dashboard', requireLogin, (req, res) => {
  const { username, role } = req.session.user;
  res.send(`
    <h1>Dashboard</h1>
    <p>Welcome, ${username}! Your role is <strong>${role}</strong>.</p>
    <p><a href="/admin/reports">Admin Reports</a> (admins only)</p>
    <p><a href="/logout">Logout</a></p>
  `);
});

// Protected admin route: guests receive 403 Forbidden
app.get('/admin/reports', requireAdmin, (req, res) => {
  res.send(`
    <h1>Admin Reports</h1>
    <p>Confidential sales report - visible to admins only.</p>
    <p>Total users: 42 | Orders today: 17</p>
    <p><a href="/dashboard">Back to Dashboard</a> | <a href="/logout">Logout</a></p>
  `);
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login.html'));
});

app.get('/', (req, res) => res.redirect('/login.html'));

app.listen(3000, () => console.log('Task 2 (roles) running on http://localhost:3000'));
