// Lab 14 local API server.
// A small Express REST API for products, kept in memory, matching the
// response shape used in the lab manual: { success, data } on success and
// { success: false, error } on failure.
// Run it BEFORE the React app:  node server.js   (or: npm run server)
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// In-memory data store (stands in for the Lab 12 API / database).
let nextId = 6;
let products = [
  { _id: '1', name: 'Wireless Headphones', price: 4999 },
  { _id: '2', name: 'Mechanical Keyboard', price: 8999 },
  { _id: '3', name: 'USB-C Hub', price: 2499 },
  { _id: '4', name: 'Laptop Stand', price: 3499 },
  { _id: '5', name: 'Webcam HD 1080p', price: 6499 }
];

function findProduct(id) {
  return products.find(p => p._id === String(id));
}

function validate(body) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const price = Number(body.price);
  if (!name) return { error: 'Product name is required.' };
  if (Number.isNaN(price) || price < 0) return { error: 'Price must be a non-negative number.' };
  return { name, price };
}

// GET /api/products - list all products
app.get('/api/products', (req, res) => {
  res.json({ success: true, data: products });
});

// GET /api/products/:id - one product
app.get('/api/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found.' });
  }
  res.json({ success: true, data: product });
});

// POST /api/products - create a product
app.post('/api/products', (req, res) => {
  const result = validate(req.body || {});
  if (result.error) {
    return res.status(400).json({ success: false, error: result.error });
  }
  const product = { _id: String(nextId++), name: result.name, price: result.price };
  products.push(product);
  res.status(201).json({ success: true, data: product });
});

// PUT /api/products/:id - update a product (Lab Task 1)
app.put('/api/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found.' });
  }
  const result = validate(req.body || {});
  if (result.error) {
    return res.status(400).json({ success: false, error: result.error });
  }
  product.name = result.name;
  product.price = result.price;
  res.json({ success: true, data: product });
});

// DELETE /api/products/:id - delete a product (Lab Task 1)
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p._id === String(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Product not found.' });
  }
  const [removed] = products.splice(index, 1);
  res.json({ success: true, data: removed });
});

app.listen(PORT, () => {
  console.log(`Lab 14 API server running at http://localhost:${PORT}/api/products`);
});
