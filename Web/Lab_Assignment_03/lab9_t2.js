const express = require('express');
const app = express();

app.use(express.json());

let products = [
    { id: 1, name: 'Wireless Mouse', price: 2500 },
    { id: 2, name: 'Mechanical Keyboard', price: 7500 },
    { id: 3, name: 'USB-C Hub', price: 4200 }
];

// Get all products
app.get('/products', (req, res) => res.json(products));

// Get one product
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
});

// Add a new product
app.post('/products', (req, res) => {
    const product = { id: products.length + 1, name: req.body.name, price: req.body.price };
    products.push(product);
    res.status(201).json(product);
});

// Update a product
app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));
    if (!product) return res.status(404).json({ message: 'Product not found' });
    product.name = req.body.name;
    product.price = req.body.price;
    res.json(product);
});

// Delete a product
app.delete('/products/:id', (req, res) => {
    products = products.filter(p => p.id !== Number(req.params.id));
    res.json({ message: 'Product deleted' });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
