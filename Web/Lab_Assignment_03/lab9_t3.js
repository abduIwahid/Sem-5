const express = require('express');
const app = express();

const products = [
    { id: 1, name: 'Smartphone X1', category: 'electronics', price: 85000 },
    { id: 2, name: 'Wireless Earbuds', category: 'electronics', price: 6500 },
    { id: 3, name: 'Cotton T-Shirt', category: 'clothing', price: 1800 },
    { id: 4, name: 'Running Shoes', category: 'footwear', price: 9200 },
    { id: 5, name: 'Phone Case', category: 'accessories', price: 1200 }
];

app.get('/search', (req, res) => {
    const term = (req.query.term || '').toLowerCase();
    const category = (req.query.category || '').toLowerCase();
    const results = products.filter(p =>
        p.name.toLowerCase().includes(term) &&
        (category === '' || p.category === category)
    );
    if (results.length === 0) {
        return res.json({ message: 'No products found matching your search.' });
    }
    res.json(results);
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
