const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session setup (same pattern as the manual)
app.use(session({
  secret: 'lab10-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 15 } // 15 minutes
}));

// Make sure every session has a cart array
app.use((req, res, next) => {
  if (!req.session.cart) req.session.cart = [];
  next();
});

// POST /cart/add - add an item name to the session cart
app.post('/cart/add', (req, res) => {
  const item = (req.body.item || '').trim();
  if (!item) return res.status(400).send('Item name is required. <a href="/">Back</a>');
  req.session.cart.push(item);
  res.redirect('/cart');
});

// GET /cart - list the items stored in this session
app.get('/cart', (req, res) => {
  const items = req.session.cart;
  const list = items.length
    ? '<ul>' + items.map(i => `<li>${i}</li>`).join('') + '</ul>'
    : '<p>Your cart is empty.</p>';
  res.send(`
    <h1>Your Cart (${items.length} item(s))</h1>
    ${list}
    <form method="POST" action="/cart/add">
      <input name="item" placeholder="Item name" required>
      <button type="submit">Add Item</button>
    </form>
    <form method="POST" action="/cart/clear">
      <button type="submit">Clear Cart</button>
    </form>
    <p><a href="/logout">End session (destroy)</a></p>
  `);
});

// POST /cart/clear - empty the cart but keep the session
app.post('/cart/clear', (req, res) => {
  req.session.cart = [];
  res.redirect('/cart');
});

// Destroy the whole session - the cart resets with it
app.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/cart'));
});

app.listen(3000, () => console.log('Task 1 (cart) running on http://localhost:3000'));
